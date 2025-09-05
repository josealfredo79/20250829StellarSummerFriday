use soroban_sdk::{Address, String, Vec, contracttype};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum ProductCategory {
    Artesanias,
    ProductosOrganicos,
    Textiles,
    Joyeria,
    Ceramica,
    Madera,
    Cuero,
    Alimentos,
    Cosmeticos,
    Hogar,
    Arte,
    Otros,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum ProductStatus {
    Active,
    Inactive,
    OutOfStock,
    Sold,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum OrderStatus {
    Pending,
    Confirmed,
    Shipped,
    Delivered,
    Cancelled,
    Disputed,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum CertificationType {
    Organic,
    FairTrade,
    Handmade,
    Sustainable,
    Indigenous,
    Verified,
}

// Estructura para el sistema de regalías
#[contracttype]
#[derive(Clone, Debug)]
pub struct RoyaltyInfo {
    pub original_producer: Address,
    pub royalty_percentage: u32, // Basis points (10000 = 100%)
    pub total_resales: u32,
    pub total_royalties_paid: u64,
}

// Estructura para certificaciones
#[contracttype]
#[derive(Clone, Debug)]
pub struct Certification {
    pub id: u32,
    pub product_id: u32,
    pub cert_type: CertificationType,
    pub issuer: Address,
    pub details: String,
    pub issued_at: u64,
}

#[contracttype]
#[derive(Clone, Debug)]
pub struct Producer {
    pub id: Address,
    pub name: String,
    pub bio: String,
    pub location: String,
    pub contact_email: String,
    pub contact_phone: String,
    pub specialties: Vec<String>,
    pub experience_years: u32,
    pub certifications: Vec<String>,
    pub rating: u32,
    pub total_products: u32,
    pub total_sales: u32,
    pub joined_at: u64,
    pub verified: bool,
}

#[contracttype]
#[derive(Clone, Debug)]
pub struct Product {
    pub id: u32,
    pub name: String,
    pub description: String,
    pub category: ProductCategory,
    pub subcategory: String,
    pub tags: Vec<String>,
    pub producer_id: Address,
    pub producer_name: String,
    pub producer_location: String,
    pub producer_contact: String,
    pub price: u64,
    pub currency: String,
    pub quantity_available: u32,
    pub unit_type: String,
    pub certifications: Vec<Certification>,
    pub is_organic: bool,
    pub is_handmade: bool,
    pub is_fair_trade: bool,
    pub materials: Vec<String>,
    pub production_time: String,
    pub care_instructions: String,
    pub shipping_info: String,
    pub images: Vec<String>,
    pub videos: Vec<String>,
    pub status: ProductStatus,
    pub created_at: u64,
    pub updated_at: u64,
    pub total_sales: u64,
    pub rating: u32,
    pub reviews_count: u32,
    // Sistema de regalías
    pub royalty_info: RoyaltyInfo,
    pub current_owner: Address,
    pub is_resale: bool,
}

// Estructura para órdenes con sistema de regalías
#[contracttype]
#[derive(Clone, Debug)]
pub struct Order {
    pub id: u32,
    pub product_id: u32,
    pub buyer: Address,
    pub seller: Address,
    pub quantity: u32,
    pub total_price: u64,
    pub royalty_amount: u64,
    pub net_seller_amount: u64,
    pub status: OrderStatus,
    pub created_at: u64,
    pub updated_at: u64,
    pub is_resale: bool,
}

// Estructura para tracking de ownership
#[contracttype]
#[derive(Clone, Debug)]
pub struct OwnershipHistory {
    pub product_id: u32,
    pub previous_owner: Address,
    pub new_owner: Address,
    pub sale_price: u64,
    pub royalty_paid: u64,
    pub timestamp: u64,
    pub order_id: u32,
}
