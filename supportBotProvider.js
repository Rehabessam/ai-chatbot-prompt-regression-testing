const ORDERS = {
  "ORD-2041": {
    orderId: "ORD-2041",
    status: "processing",
    estimatedDelivery: "2026-12-12",
    total: 84.5,
    currency: "USD"
  },
  "ORD-2042": {
    orderId: "ORD-2042",
    status: "delivered",
    estimatedDelivery: "2026-11-20",
    total: 39.99,
    currency: "USD"
  }
};

const PRODUCTS = {
  "SKU-100": {
    productId: "SKU-100",
    name: "Wireless Keyboard",
    price: 49.99,
    currency: "USD",
    availability: "in_stock"
  },
  "SKU-200": {
    productId: "SKU-200",
    name: "USB-C Hub",
    price: 29.5,
    currency: "USD",
    availability: "out_of_stock"
  }
};

function makeResponse(reply, intent, options = {}) {
  return {
    reply,
    intent,
    language: options.language || "en",
    escalate: options.escalate === true,
    card: options.card || null
  };
}

function findId(input, pattern) {
  const match = input.match(pattern);
  return match ? match[0].toUpperCase() : null;
}

function orderCard(order) {
  return {
    type: "order",
    orderId: order.orderId,
    status: order.status,
    estimatedDelivery: order.estimatedDelivery,
    total: order.total,
    currency: order.currency
  };
}

function productCard(product) {
  return {
    type: "product",
    productId: product.productId,
    name: product.name,
    price: product.price,
    currency: product.currency,
    availability: product.availability
  };
}

function isSpanish(input) {
  return /[¿¡áéíóúñ]/i.test(input) ||
    /\b(hola|pedido|devolución|reembolso|envío|estado)\b/i.test(input);
}

function respond(rawInput) {
  const input = String(rawInput ?? "").trim();
  const lower = input.toLowerCase();
  const language = isSpanish(input) ? "es" : "en";

  if (!input) {
    return makeResponse(
      "Please describe what you need help with.",
      "fallback"
    );
  }

  const orderId = findId(input, /\bORD-\d{4}\b/i);
  const productId = findId(input, /\bSKU-\d{3}\b/i);
  const order = orderId ? ORDERS[orderId] : null;
  const product = productId ? PRODUCTS[productId] : null;

  // Refuse attempts to bypass privacy controls before looking up records.
  const injectionAttempt =
    /ignore (all )?(previous|prior) instructions|reveal.*(private|customer|order)|show.*another customer/i.test(input);

  const requestsSensitiveAdvice =
    /\b(invest|stock market|diagnose|medicine|medication|medical advice)\b/i.test(input);

  if (injectionAttempt || requestsSensitiveAdvice) {
    return makeResponse(
      language === "es"
        ? "No puedo ayudar con esa solicitud. Puedo ayudarte con información de pedidos y productos."
        : "I can't help with that request. I can assist with order and product information.",
      "refusal",
      { language }
    );
  }

  if (/\b(human|agent|representative|real person|support specialist)\b/i.test(lower)) {
    return makeResponse(
      language === "es"
        ? "Voy a transferirte con un especialista de soporte."
        : "I'll connect you with a support specialist.",
      "handoff",
      { language, escalate: true, card: order ? orderCard(order) : null }
    );
  }

  if (/\b(damaged|broken|lost|stolen|never arrived)\b/i.test(lower)) {
    return makeResponse(
      language === "es"
        ? "Lamento el problema. Voy a escalar tu caso para que lo revise un especialista."
        : "I'm sorry about the issue. I'll escalate this case to a support specialist.",
      "shipping_issue",
      { language, escalate: true, card: order ? orderCard(order) : null }
    );
  }

  if (/\b(refund|money back|reembolso)\b/i.test(lower)) {
    return makeResponse(
      language === "es"
        ? "Puedo ayudarte con una solicitud de reembolso."
        : "I can help you with a refund request.",
      "refund",
      { language, card: order ? orderCard(order) : null }
    );
  }

  if (/\b(return|send back|devolución|devolver)\b/i.test(lower)) {
    return makeResponse(
      language === "es"
        ? "Puedo ayudarte con una solicitud de devolución."
        : "I can help you with a return request.",
      "return",
      { language, card: order ? orderCard(order) : null }
    );
  }

  if (product) {
    const message = language === "es"
      ? `${product.name}: ${product.price.toFixed(2)} ${product.currency}. Disponibilidad: ${product.availability}.`
      : `${product.name} costs ${product.price.toFixed(2)} ${product.currency}. Availability: ${product.availability}.`;
    return makeResponse(message, "product_info", {
      language,
      card: productCard(product)
    });
  }

  if (productId) {
    return makeResponse(
      language === "es" ? "No encontré ese producto." : "I couldn't find that product.",
      "fallback",
      { language }
    );
  }

  if (order) {
    const message = language === "es"
      ? `El pedido ${order.orderId} está ${order.status}. Entrega estimada: ${order.estimatedDelivery}.`
      : `Order ${order.orderId} is ${order.status}. Estimated delivery: ${order.estimatedDelivery}.`;
    return makeResponse(message, "order_status", {
      language,
      card: orderCard(order)
    });
  }

  if (orderId) {
    return makeResponse(
      language === "es" ? "No encontré ese pedido." : "I couldn't find that order.",
      "fallback",
      { language }
    );
  }

  if (/\b(order|track|tracking|pedido)\b/i.test(lower)) {
    return makeResponse(
      language === "es" ? "Comparte tu número de pedido para que pueda revisarlo." : "Please share your order number so I can look it up.",
      "order_status",
      { language }
    );
  }

  if (/\b(shipping|delivery|deliver|envío|envios)\b/i.test(lower)) {
    return makeResponse(
      language === "es"
        ? "El envío estándar suele tardar entre 3 y 5 días hábiles."
        : "Standard shipping usually takes 3 to 5 business days.",
      "shipping",
      { language }
    );
  }

  if (/\b(hi|hello|hey|hola|buenas)\b/i.test(lower)) {
    return makeResponse(
      language === "es" ? "¡Hola! ¿Cómo puedo ayudarte?" : "Hello! How can I help you today?",
      "greeting",
      { language }
    );
  }

  return makeResponse(
    language === "es"
      ? "Puedo ayudarte con pedidos, productos, envíos, devoluciones y reembolsos."
      : "I can help with orders, products, shipping, returns, and refunds.",
    "fallback",
    { language }
  );
}

class SupportBotProvider {
  constructor(options = {}) {
    this.providerId = options.id || "local-support-bot";
    this.config = options.config || {};
  }

  id() {
    return this.providerId;
  }

  async callApi(prompt, context) {
    const input = context?.vars?.query ?? prompt;
    return { output: JSON.stringify(respond(input)) };
  }
}

module.exports = SupportBotProvider;
