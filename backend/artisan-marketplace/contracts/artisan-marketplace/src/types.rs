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
    pub certifications: Vec<String>,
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
}
