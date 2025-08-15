import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ICategory } from '../../../categories/models/icategory';
import { CategoryService } from '../../../categories/services/category.service';
import { BookService } from '../../services/book.service';
import { CommonModule } from '@angular/common';
import { IBookRequest } from '../../models/ibook-request';
import Swal from 'sweetalert2';
import { IBook } from '../../models/ibook';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './book-details.component.html',
  styleUrl: './book-details.component.css'
})
export class BookDetailsComponent implements OnInit{

  private router=inject(Router)

  private activateRoute=inject(ActivatedRoute)

  public categories: ICategory[]=[]

  private bookService=inject(BookService)
  private categoryService=inject(CategoryService)

  private formBuilder=inject(FormBuilder)

  public frmBookDetails:FormGroup=new FormGroup({});
  private id:number=0;

  arrMeta: any;
  categorias : any;
  arrCategorias: any;

  libros : any;
  arrLibros: any;
  modoActualizar:boolean = false;

  ngOnInit(): void {
    console.log('BookListComponent::ngOnInit')
    this.createFormProduct()
    this.getCategories();
    //this.findById(6)
    console.log(this.activateRoute)
    this.activateRoute.params.subscribe(
      (params)=>{
        console.log(params)
        console.log(params['id'])
        if(params['id']){
          this.id=params['id']
          this.findById(params['id'])
          this.modoActualizar=true;
        }
      }
    )

/*     this.fp['categoryId']?.valueChanges.subscribe(value => {
      console.log('Selected value:', value);
      this.fp['category'].setValue(value)
    }); */
    //this.findById(6)
  }

  findById(id:number){
      this.bookService.findById(id).subscribe({
          next: (res:IBook) =>{
            console.log(res)
            this.libros = res;
            this.arrMeta = this.libros.metadata;
            this.arrLibros = this.libros.libroResponse.libro;
            for (let i = 0; i < this.arrMeta.length; i++) {
                if(this.arrMeta[i].codigo==="00"){
                  this.frmBookDetails.patchValue(this.arrLibros[i])
                  this.fp['categoryId'].setValue(this.arrLibros[i].categoria.id)
                }
            }
            //this.frmBookDetails.patchValue(res)
            //this.fp['categoryId'].setValue(res.categoria.id)
            //this.fp['category'].setValue('')

          },
          error:(err) =>{
              console.error(err)
              Swal.fire('Error', 'Error al buscar el libro', 'error');
          },
          complete:() =>{
              //
          },
        })

  }

  grabar(){
    if(!this.frmBookDetails.valid){
      return
    }

    const nombre=this.frmBookDetails.controls['nombre'].value || '';
    const descripcion=this.frmBookDetails.controls['descripcion'].value || '';
    const categoryId=this.frmBookDetails.controls['categoryId'].value || '';

    const iBookRequest:IBookRequest={
      nombre:nombre,
      descripcion:descripcion,
      //categoryId:categoryId
      categoria: {
        id: categoryId,
        nombre: '', // opcional
        descripcion: '' // opcional
      }
    }

    console.log(iBookRequest)
    console.log(JSON.stringify(iBookRequest))
    console.log(this.id)
    if(this.id>0){
        console.log('22222');
        this.bookService.update(this.id,iBookRequest).subscribe({
          next: (res) =>{
              console.log(res)
              this.libros = res;
              this.arrMeta = this.libros.metadata;
              this.arrLibros = this.libros.libroResponse.libro;
            for (let i = 0; i < this.arrMeta.length; i++) {
                if(this.arrMeta[i].codigo==="00"){
                  Swal.fire({
                      title: 'Libro actualizado!',
                      width: 800,
                      html:
                          '<div style="color:black;text-align:center"> <b style="font-size:20px">La actualización del libro se ha realizado satisfactoriamente  </b></div> <br></br>' ,
                      icon: 'success',
                      confirmButtonColor: '#F07E26',
                      allowOutsideClick:false,
                      confirmButtonText: 'Aceptar'
                  }).then((result) => {
                      if (result.isConfirmed) {
                          this.frmBookDetails.enable();
                          this.router.navigate(['books/list']);
                      }
                  })
                }
            }
          },
          error:(err) =>{
              console.error(err)
              Swal.fire('Error', 'Error al actualizar el libro', 'error');
          },
          complete:() =>{
              //
          },
        })
    }else{
        console.log('11111');
        this.bookService.save(iBookRequest).subscribe({
          next: (res) =>{
              console.log(res)
              this.libros = res;
              this.arrMeta = this.libros.metadata;
              this.arrLibros = this.libros.libroResponse.libro;
            for (let i = 0; i < this.arrMeta.length; i++) {
                if(this.arrMeta[i].codigo==="00"){
                  Swal.fire({
                      title: 'Libro registrado!',
                      width: 800,
                      html:
                          '<div style="color:black;text-align:center"> <b style="font-size:20px">El libro se ha registrado satisfactoriamente. El código generado es '+ this.arrLibros[i].id+'.  </b></div> <br></br>' ,
                      icon: 'success',
                      confirmButtonColor: '#F07E26',
                      allowOutsideClick:false,
                      confirmButtonText: 'Aceptar'
                  }).then((result) => {
                      if (result.isConfirmed) {
                          this.frmBookDetails.enable();
                          this.router.navigate(['books/list']);
                      }
                  })
                }
            }

          },
          error:(err) =>{
              console.error(err)
              Swal.fire('Error', 'Error al registrar el libro', 'error');
          },
          complete:() =>{
              //
          },
        })
    }
  }

  cancelar(){
      this.router.navigate(['books/list']);
  }

  getCategories(){
    this.categoryService.getAll().subscribe(
      (res)=>{
        console.log(res);
        this.categorias = res;
        this.arrMeta = this.categorias.metadata;
        this.arrCategorias = this.categorias.categoriaResponse.categoria;
        this.categories=this.arrCategorias;
      }
    )
  }

  get fp(): { [key: string]: AbstractControl } {
    return this.frmBookDetails.controls;
  }

  createFormProduct(){
    this.frmBookDetails= this.formBuilder.group(
      {
        nombre: [
          '', // + new Date()
            [
              Validators.required,
              Validators.minLength(3),
              Validators.maxLength(160),
            ]
        ],
        descripcion: [
          '',
            [
              Validators.required,
              Validators.minLength(15),
              Validators.maxLength(600),
            ]
        ],
        categoryId: [
          '',
          [
            Validators.required
          ]]
/*         category: [
          'x',
          [
            Validators.required
          ]] */
      }
    )
  }

}
