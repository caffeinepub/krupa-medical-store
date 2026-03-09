import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface ContactMessage {
    id: bigint;
    name: string;
    email: string;
    message: string;
}
export interface Medicine {
    id: bigint;
    name: string;
    description: string;
    stock: bigint;
    imageUrl: string;
    category: string;
    price: number;
}
export interface Prescription {
    id: bigint;
    blob: ExternalBlob;
    patientName: string;
}
export interface backendInterface {
    addMedicine(name: string, category: string, price: number, description: string, stock: bigint, imageUrl: string): Promise<bigint>;
    addPrescription(patientName: string, blob: ExternalBlob): Promise<bigint>;
    getContactMessages(): Promise<Array<ContactMessage>>;
    getMedicines(): Promise<Array<Medicine>>;
    getPrescription(id: bigint): Promise<Prescription | null>;
    getPrescriptions(): Promise<Array<Prescription>>;
    searchMedicines(keyword: string): Promise<Array<Medicine>>;
    submitContactMessage(name: string, email: string, message: string): Promise<bigint>;
}
