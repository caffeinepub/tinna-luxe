import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type CategoryId = bigint;
export type InquiryId = bigint;
export interface Inquiry {
    name: string;
    message: string;
    interestedIn: string;
    phone: string;
}
export interface Category {
    tagline: string;
    name: string;
    description: string;
}
export interface backendInterface {
    addCategory(category: Category): Promise<CategoryId>;
    getAllCategories(): Promise<Array<Category>>;
    getAllInquiries(): Promise<Array<Inquiry>>;
    getCategoryById(id: CategoryId): Promise<Category>;
    getVisitorCount(): Promise<bigint>;
    incrementVisitorCount(): Promise<bigint>;
    submitInquiry(inquiry: Inquiry): Promise<InquiryId>;
}
