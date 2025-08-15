import { Component, inject, OnInit } from '@angular/core';
import { BookService } from '../../services/book.service';
import { CategoryService } from '../../../categories/services/category.service';
import { IBook } from '../../models/ibook';
import { Router, RouterLink } from '@angular/router';
import { PageChangedEvent, PaginationModule } from 'ngx-bootstrap/pagination';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ICategory } from '../../../categories/models/icategory';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule,PaginationModule, FormsModule],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.css'
})
export class BookListComponent implements OnInit{
  private books: IBook[]=[]
  categories: ICategory[]=[]
  private bookService=inject(BookService)
  private categoryService=inject(CategoryService)
  private router=inject(Router);

  pagedItems:IBook[]=[];
  currentPage = 0;
  page?: number;
  totalItems:number=0
  itemsPerPage:number=5

  arrMeta: any;
  libros : any;
  arrLibros: any;

  //arrMeta: any;
  categorias : any;
  arrCategorias: any;

  frmBookList: FormGroup;

  constructor(private fb: FormBuilder) {
    // Inicializamos el form con un valor por defecto en categoriaId
    this.frmBookList = this.fb.group({
        categoryId: [0],
        nombre:''
    });
  }

  ngOnInit(): void {
    console.log('BookListComponent::ngOnInit')
    this.getAll();
    this.getCategories();
  }

  pageChanged(event: PageChangedEvent): void {
    this.page = event.page;
    const startItem = (event.page - 1) * this.itemsPerPage; //20
    const endItem = event.page * this.itemsPerPage; //30
    this.pagedItems = this.books.slice(startItem, endItem);
  }

  onSubmit(){
    const nombre =this.frmBookList.controls['nombre'].value || '';
    const categoryId =this.frmBookList.controls['categoryId'].value??0;
    //console.log(title)
    console.log(categoryId)
    //this.findByTitle(title)
    this.findByCategoryTitle(categoryId,nombre)
    //this.findByCategoryId(categoryId)

  }

  findByCategoryTitle(categoryId:number, nombre: string){

    this.bookService.findByCategoryName(categoryId, nombre).subscribe({
      next:  (res)=>{
        console.log(res);
        this.libros = res;
        this.arrMeta = this.libros.metadata;
        this.arrLibros = this.libros.libroResponse.libro;
        this.books=this.arrLibros;
        this.totalItems=this.books.length
        this.pagedItems = this.books.slice(0, this.itemsPerPage);
      },
      error: () => {
        Swal.fire('Error', 'No se encontraron datos', 'error');
        this.arrLibros = null;
        this.books=this.arrLibros;
        this.totalItems=0
        this.pagedItems = [];
      }
    })
  }

  findByCategoryId(categoryId:number){

    this.bookService.findByIdCategoria(categoryId).subscribe({
      next:  (res)=>{
        console.log(res);
        this.libros = res;
        this.arrMeta = this.libros.metadata;
        this.arrLibros = this.libros.libroResponse.libro;
        this.books=this.arrLibros;
        this.totalItems=this.books.length
        this.pagedItems = this.books.slice(0, this.itemsPerPage);
      },
      error: () => {
        Swal.fire('Error', 'No se encontraron datos', 'error');
        this.arrLibros = null;
        this.books=this.arrLibros;
        this.totalItems=0
        this.pagedItems = [];
      }
    })
  }

  limpiar(){
    this.frmBookList.controls['nombre'].setValue('')
    this.frmBookList.controls['categoryId'].setValue('0')
    //this.findByTitle('')
    this.getAll()
  }

  nuevo(){
    this.router.navigate(['books/details']);
  }

  getAll(){
      this.bookService.getAll().subscribe(
      (res)=>{
        console.log(res);
        this.libros = res;
        this.arrMeta = this.libros.metadata;
        this.arrLibros = this.libros.libroResponse.libro;

        this.books=this.arrLibros;
        this.totalItems=this.arrLibros.length
        this.pagedItems = this.books.slice(0, this.itemsPerPage);
        console.log(this.totalItems);
        console.log(this.pagedItems);
      }

    )
  }

  edit(book:IBook){
    this.router.navigate(['books/details', book.id]);
  }

  eliminar(book:IBook){
      Swal.fire({
        title: "Alerta",
        text: "Confirma la eliminación del libro "+ book.nombre,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Si",
        cancelButtonText:'No'
      }).then((result) => {
        if (result.isConfirmed) {
          this.bookService.delete(book.id??0).subscribe({
          next: (res) =>{
              console.log(res)
              //this.toastr.success('El producto ha sido eliminado con exito','Aviso')
              Swal.fire({
                title: "El libro ha sido eliminado con exito",
                icon: "success",
                draggable: true
              });
              this.getAll();
          },
          error:(err) =>{
              console.error(err)
              Swal.fire('Error', 'Error al eliminar el libro', 'error');
          },
          complete:() =>{
              //
          },
        })
        }
      });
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
}
