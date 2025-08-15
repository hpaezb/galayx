import { ICategory } from "../../categories/models/icategory"

export interface IBookRequest {
  nombre: string
  descripcion: string
  //categoryId: string
  categoria: ICategory
}
