import { ICategory } from "../../categories/models/icategory"

export interface IBook {
  id: number
  nombre: string
  descripcion: string
  categoria: ICategory
}


