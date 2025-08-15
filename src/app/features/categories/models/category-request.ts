export class CategoryRequest {
  nombre: string
  descripcion: string

  constructor( nombre:string, descripcion:string){
    this.nombre=nombre.toUpperCase()
    this.descripcion=descripcion.toUpperCase()
/*     if(image){
      this.image=this.CATEGOROY_IMAGE
    }
    this.image=image */

  }

  validate():boolean{
    if(this.nombre && this.nombre.trim().length>5){
      return true;
    }
    return false;
  }
}
