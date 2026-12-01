/**
 * econ-math.js - toàn bộ công thức kinh tế dùng chung.
 * Quy ước: Qd = a + b*P (b < 0), Qs = c + d*P (d > 0).
 * Chỉ tính toán, không chạm DOM, để dùng được ở cả trang sinh viên lẫn giảng viên.
 */

export const round = (value, digits = 2) => {
  const factor = 10 ** digits;
  return Math.round((value + Number.EPSILON) * factor) / factor;
};

export const demandQuantity = ({ a, b }, price) => a + b * price;

export const supplyQuantity = ({ c, d }, price) => c + d * price;

/** Giải Qd = Qs. Ném lỗi nếu hai đường song song. */
export function equilibrium(params) {
  const { a, b, c, d } = params;
  const denominator = d - b;
  if (Math.abs(denominator) < 1e-9) {
    throw new Error('Hai đường cung và cầu song song nên không có điểm cân bằng.');
  }
  const price = (a - c) / denominator;
  return { price, quantity: demandQuantity(params, price) };
}

/**
 * Áp chính sách lên tham số đồ thị.
 * tax/subsidy: thuế vào người bán làm dịch đường cung.
 * priceCeiling/priceFloor: không dịch đường, chỉ can thiệp giá.
 */
export function applyPolicy(params, policy, value) {
  const { c, d } = params;
  switch (policy) {
    case 'tax':
      return { ...params, c: c - d * value };
    case 'subsidy':
      return { ...params, c: c + d * value };
    default:
      return { ...params };
  }
}

export const POLICY_LABELS = {
  tax: 'Thuế',
  subsidy: 'Trợ cấp',
  priceCeiling: 'Giá trần',
  priceFloor: 'Giá sàn',
};

/**
 * Kết quả đầy đủ của một chính sách: giá, lượng, thiếu hụt/dư thừa, mất không.
 * @returns {{policy:string, value:number, baseline:{price:number,quantity:number}, priceBuyer:number|null, priceSeller:number|null, quantity:number, shortage:number, surplus:number, deadweightLoss:number, binding:boolean, lines:string[]}}
 */
export function policyOutcome(params, policy, value) {
  const baseline = equilibrium(params);
  const label = POLICY_LABELS[policy] || policy;

  if (policy === 'tax' || policy === 'subsidy') {
    const next = equilibrium(applyPolicy(params, policy, value));
    const isTax = policy === 'tax';
    const traded = Math.max(0, next.quantity);
    const quantityChange = Math.abs(baseline.quantity - traded);
    const deadweightLoss = (value * quantityChange) / 2;

    const lines = [
      isTax
        ? `Thuế ${value} đánh vào người bán làm chi phí biên tăng, đường cung dịch lên trên ${value}.`
        : `Trợ cấp ${value} cho người bán làm chi phí biên giảm, đường cung dịch xuống dưới ${value}.`,
      `Giá người mua trả: ${round(next.price)}; giá người bán thực nhận: ${round(isTax ? next.price - value : next.price + value)}.`,
      `Lượng giao dịch giảm từ ${round(baseline.quantity)} xuống ${round(traded)}.`,
      deadweightLoss > 0
        ? `Mất không xã hội xấp xỉ ${round(deadweightLoss)} (tam giác giữa lượng cũ và lượng mới).`
        : 'Không phát sinh mất không vì lượng giao dịch không đổi.',
    ];

    return {
      policy,
      label,
      value,
      baseline,
      priceBuyer: next.price,
      priceSeller: isTax ? next.price - value : next.price + value,
      quantity: traded,
      shortage: 0,
      surplus: 0,
      deadweightLoss,
      binding: true,
      lines,
    };
  }

  if (policy === 'priceCeiling' || policy === 'priceFloor') {
    const isCeiling = policy === 'priceCeiling';
    const binding = isCeiling ? value < baseline.price : value > baseline.price;
    const qd = demandQuantity(params, value);
    const qs = supplyQuantity(params, value);
    const shortage = Math.max(0, qd - qs);
    const surplus = Math.max(0, qs - qd);
    const quantity = Math.min(qd, qs);

    const lines = [
      binding
        ? `${label} ${value} có hiệu lực vì ${isCeiling ? 'thấp hơn' : 'cao hơn'} giá cân bằng ${round(baseline.price)}.`
        : `${label} ${value} không có hiệu lực vì ${isCeiling ? 'cao hơn' : 'thấp hơn'} giá cân bằng ${round(baseline.price)}; thị trường vẫn cân bằng tự do.`,
      `Tại mức giá can thiệp, lượng cầu ${round(qd)} và lượng cung ${round(qs)}.`,
      shortage > 0 ? `Thiếu hụt ${round(shortage)} sản phẩm.` : null,
      surplus > 0 ? `Dư thừa ${round(surplus)} sản phẩm.` : null,
      'Mất không xã hội bằng phần thặng dư bị mất khi lượng giao dịch bị hạn chế.',
    ].filter(Boolean);

    return {
      policy,
      label,
      value,
      baseline,
      priceBuyer: value,
      priceSeller: value,
      quantity: Math.max(0, quantity),
      shortage,
      surplus,
      deadweightLoss: binding && shortage + surplus > 0
        ? Math.abs((baseline.quantity - Math.max(0, quantity)) * (baseline.price - value)) / 2
        : 0,
      binding,
      lines,
    };
  }

  throw new Error(`Chính sách không hỗ trợ: ${policy}`);
}

/** Độ co giãn điểm của cầu theo giá: Ed = b * P / Q. */
export function priceElasticity({ a, b }, price) {
  const quantity = a + b * price;
  if (Math.abs(quantity) < 1e-9) return null;
  return b * (price / quantity);
}

export function elasticityLabel(ed) {
  if (ed === null) return 'Không xác định';
  const abs = Math.abs(ed);
  if (abs < 0.999) return 'Cầu kém co giãn';
  if (abs > 1.001) return 'Cầu co giãn mạnh';
  return 'Co giãn đơn vị';
}

/** MC = mcIntercept + mcSlope * Q */
export const marginalCost = ({ mcIntercept, mcSlope }, quantity) =>
  mcIntercept + mcSlope * quantity;

/** Sản lượng tối ưu của doanh nghiệp cạnh tranh hoàn hảo: P = MC. */
export function profitMaxQuantity({ mcIntercept, mcSlope }, price) {
  if (Math.abs(mcSlope) < 1e-9) return null;
  const quantity = (price - mcIntercept) / mcSlope;
  return quantity > 0 ? quantity : null;
}

/** So khớp đáp án số có dung sai. */
export function isAnswerCorrect(expected, actual, tolerance = 0) {
  if (actual === '' || actual === null || actual === undefined) return false;
  const value = Number(actual);
  if (Number.isNaN(value)) return false;
  return Math.abs(value - Number(expected)) <= Math.abs(tolerance);
}
