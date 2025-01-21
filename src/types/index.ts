export type portType = string | number;
export type StrUndefined = string | undefined;
export interface BookType {
	title: string;
	medium: string;
	price: number;
	iban?: string; // Optional field
}
