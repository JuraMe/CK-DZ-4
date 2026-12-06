// Калькулятор заказов мастерской рекламной продукции.

// Способ получения заказа: только самовывоз или курьер.
type DeliveryMethod = "pickup" | "courier";

// Форма заказа: пять полей и их типы.
interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}
