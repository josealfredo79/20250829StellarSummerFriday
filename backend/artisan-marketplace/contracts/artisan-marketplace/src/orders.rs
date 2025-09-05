use soroban_sdk::{log, token, Address, Env};
use crate::types::{Order, OrderStatus, Product, ProductStatus};
use crate::storage::DataKey;

pub fn create_order(
    env: Env, 
    buyer: Address,
    product_id: u32,
    quantity: u32
) -> u32 {
    buyer.require_auth();
    
    let product: Product = env.storage().persistent().get(&DataKey::Product(product_id)).expect("Producto no encontrado");
    
    if product.quantity_available < quantity {
        panic!("Cantidad insuficiente disponible");
    }
    
    if product.status != crate::types::ProductStatus::Active {
        panic!("Producto no disponible para la venta");
    }
    
    let mut order_counter: u32 = env.storage().instance().get(&DataKey::OrderCounter).unwrap_or(0);
    order_counter += 1;
    
    let total_price = product.price * quantity as u64;
    let is_resale = product.is_resale;
    
    let (royalty_amount, net_seller_amount) = if is_resale && product.royalty_info.royalty_percentage > 0 {
        let royalty = (total_price * product.royalty_info.royalty_percentage as u64) / 10000;
        (royalty, total_price - royalty)
    } else {
        (0, total_price)
    };

    let order = Order {
        id: order_counter,
        product_id,
        buyer: buyer.clone(),
        seller: product.current_owner.clone(),
        quantity,
        total_price,
        royalty_amount,
        net_seller_amount,
        status: OrderStatus::Pending,
        created_at: env.ledger().timestamp(),
        updated_at: env.ledger().timestamp(),
        is_resale,
    };
    
    env.storage().persistent().set(&DataKey::Order(order_counter), &order);
    env.storage().instance().set(&DataKey::OrderCounter, &order_counter);
    
    log!(&env, "Orden #{} creada para producto #{}", order_counter, product_id);
    order_counter
}

pub fn confirm_order_and_transfer(
    env: Env,
    order_id: u32,
    seller: Address,
    buyer: Address,
) {
    seller.require_auth();
    buyer.require_auth();

    let mut order: Order = env.storage().persistent().get(&DataKey::Order(order_id)).expect("Orden no encontrada");
    let mut product: Product = env.storage().persistent().get(&DataKey::Product(order.product_id)).expect("Producto no encontrado");

    if order.seller != seller {
        panic!("No autorizado para confirmar esta orden");
    }
    if order.buyer != buyer {
        panic!("El comprador en la orden no coincide con el firmante");
    }
    if order.status != OrderStatus::Pending {
        panic!("La orden no está pendiente");
    }

    let token_address: Address = env.storage().instance().get(&DataKey::TokenAddress).expect("Token no configurado");
    let token_client = token::Client::new(&env, &token_address);
    
    // Transferencia del comprador al vendedor (monto neto)
    token_client.transfer(&order.buyer, &seller, &(order.net_seller_amount as i128));

    // Lógica de regalías
    if order.is_resale && order.royalty_amount > 0 {
        let mut royalty_info = product.royalty_info.clone();
        token_client.transfer(&order.buyer, &royalty_info.original_producer, &(order.royalty_amount as i128));
        royalty_info.total_royalties_paid += order.royalty_amount;
        royalty_info.total_resales += 1;
        product.royalty_info = royalty_info;
    }

    // Actualizar estado y propiedad
    product.quantity_available -= order.quantity;
    if product.quantity_available == 0 {
        product.status = ProductStatus::Sold;
    }
    product.current_owner = order.buyer.clone();
    product.is_resale = true;
    product.total_sales += order.quantity as u64;
    product.updated_at = env.ledger().timestamp();

    order.status = OrderStatus::Confirmed;
    order.updated_at = env.ledger().timestamp();

    env.storage().persistent().set(&DataKey::Order(order_id), &order);
    env.storage().persistent().set(&DataKey::Product(order.product_id), &product);

    log!(&env, "Orden #{} confirmada. Producto #{} transferido a {}", order_id, order.product_id, order.buyer);
}

pub fn get_order(env: Env, order_id: u32) -> Order {
    env.storage().persistent().get(&DataKey::Order(order_id)).expect("Orden no encontrada")
}

