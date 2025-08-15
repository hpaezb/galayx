import { Component, inject, OnInit } from '@angular/core';
import { ICategory } from '../../models/icategory';
import { CategoryService } from '../../services/category.service';
import { JsonPipe, UpperCasePipe } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PageChangedEvent, PaginationModule } from 'ngx-bootstrap/pagination';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [
    FormsModule, // Template Forms
    ReactiveFormsModule, // Reactive Forms
    PaginationModule,
    UpperCasePipe
  ],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.css'
})
export class CategoryListComponent implements OnInit {

  private categories: ICategory[]=[]
  //private bookService=inject(BookService)
  private categoryService=inject(CategoryService)
  private router=inject(Router);
  pagedItems:ICategory[]=[];
  currentPage = 0;
  page?: number;
  totalItems:number=0
  itemsPerPage:number=5

  arrMeta: any;
  categorias : any;
  arrCategorias: any;

  frmCategoryList= new FormGroup(
    {
      descripcion: new FormControl('')
    }
  );

  ngOnInit(): void {
    console.log('CategoryListComponent::ngOnInit')
    this.getAll()
  }

  pageChanged(event: PageChangedEvent): void {
    this.page = event.page;
    const startItem = (event.page - 1) * this.itemsPerPage; //20
    const endItem = event.page * this.itemsPerPage; //30
    this.pagedItems = this.categories.slice(startItem, endItem);
  }

  getAll(){
      this.categoryService.getAll().subscribe(
      (res)=>{
        this.categorias = res;
        this.arrMeta = this.categorias.metadata;
        this.arrCategorias = this.categorias.categoriaResponse.categoria;
        console.log(this.categories);
        console.log(this.arrMeta);
        console.log(this.arrCategorias);
        this.categories=this.arrCategorias;
        this.totalItems=this.categories.length
        this.pagedItems = this.categories.slice(0, this.itemsPerPage);
        console.log(this.categories);
        console.log(this.totalItems);
        console.log(this.pagedItems);
        //this.products=res
        //this.totalItems=this.products.length
        //this.pagedItems = this.products.slice(0, this.itemsPerPage);
      }

    )
  }

  limpiar(){
    this.frmCategoryList.controls['descripcion'].setValue('')
    this.getAll()
  }

  nuevo(){
    this.router.navigate(['categories/details']);
  }

  edit(category:ICategory){
      this.router.navigate(['categories/details', category.id]);
  }

  eliminar(category:ICategory){
      Swal.fire({
        title: "Alerta",
        text: "Confirma la eliminación de la categoria "+ category.nombre,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Si",
        cancelButtonText:'No'
      }).then((result) => {
        if (result.isConfirmed) {
          this.categoryService.delete(category.id??0).subscribe({
          next: (res) =>{
              console.log(res)
              Swal.fire({
                title: "La categoria ha sido eliminado con exito",
                icon: "success",
                draggable: true
              });
              this.getAll();
          },
          error:(err) =>{
              console.error(err)
              Swal.fire('Error', 'Error al eliminar la categoria', 'error');
          },
          complete:() =>{
              //
          },
        })
        }
      });
  }

  onSubmit(){
    const descripcion =this.frmCategoryList.controls['descripcion'].value || '';
    console.log(descripcion)
    this.findCategoriesDescription(descripcion)

  }

  findCategoriesDescription(descripcion?:string | null){
    this.categoryService.findCategoriesDescription(descripcion).subscribe({
      next:  (res)=>{
        console.log(res);
        this.categorias = res;
        this.arrMeta = this.categorias.metadata;
        this.arrCategorias = this.categorias.categoriaResponse.categoria;
        this.categories=this.arrCategorias;
        this.totalItems=this.categories.length
        this.pagedItems = this.categories.slice(0, this.itemsPerPage);
      },
      error: () => {
        Swal.fire('Error', 'No se encontraron datos', 'error');
        this.arrCategorias = null;
        this.categories=this.arrCategorias;
        this.totalItems=0
        this.pagedItems = [];
      }
    })
  }
}
