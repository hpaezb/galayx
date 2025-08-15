import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoryService } from '../../services/category.service';
import Swal from 'sweetalert2';
import { CategoryRequest } from '../../models/category-request';
import { ICategory } from '../../models/icategory';

@Component({
  selector: 'app-category-details',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './category-details.component.html',
  styleUrl: './category-details.component.css'
})
export class CategoryDetailsComponent implements OnInit {

  private router=inject(Router)

  private activateRoute=inject(ActivatedRoute)

  private categoryService=inject(CategoryService)

  private formBuilder=inject(FormBuilder)

  public frmCategoryDetails:FormGroup=new FormGroup({});


  private id:number=0;

  arrMeta: any;
  categorias : any;
  arrCategorias: any;
  modoActualizar:boolean = false;

  ngOnInit(): void {
    console.log('CategoryDetailsComponent::ngOnInit')
    this.createFormCategory()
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
  }

  createFormCategory(){
    this.frmCategoryDetails= this.formBuilder.group(
      {
        nombre: [
          '', // + new Date()
            [
              Validators.required,
              Validators.minLength(3),
              Validators.maxLength(60),
            ]
        ],
        descripcion: [
          '',
            [
              Validators.required,
              Validators.minLength(15),
              Validators.maxLength(600),
            ]
        ]
      }
    )
  }

  grabar(){

    if(!this.frmCategoryDetails.valid){
      return
    }

    const descripcion=this.frmCategoryDetails.controls['descripcion'].value || '';
    const nombre=this.frmCategoryDetails.controls['nombre'].value || '';

    const categoryRequest= new CategoryRequest(nombre,descripcion)

    if(!categoryRequest.validate()){
      return;
    }

    //console.log(iCategoryRequest)
    //console.log(JSON.stringify(iCategoryRequest))

    if(this.id>0){
        this.categoryService.update(this.id,categoryRequest).subscribe({
          next: (res) =>{
              console.log(res)
              this.categorias = res;
              this.arrMeta = this.categorias.metadata;
              this.arrCategorias = this.categorias.categoriaResponse.categoria;
            for (let i = 0; i < this.arrMeta.length; i++) {
                if(this.arrMeta[i].codigo==="00"){
                  Swal.fire({
                      title: 'Categoria actualizado!',
                      width: 800,
                      html:
                          '<div style="color:black;text-align:center"> <b style="font-size:20px">La categoria ha sido actualizado con exito  </b></div> <br></br>' ,
                      icon: 'success',
                      confirmButtonColor: '#F07E26',
                      allowOutsideClick:false,
                      confirmButtonText: 'Aceptar'
                  }).then((result) => {
                      if (result.isConfirmed) {
                          this.frmCategoryDetails.enable();
                          this.router.navigate(['categories/list']);
                      }
                  })
                }
            }
          },
          error:(err) =>{
              console.error(err)
              Swal.fire('Error', 'Error al actualizar la categoria', 'error');
          },
          complete:() =>{
              //
          },
        })

    }else{
        this.categoryService.save(categoryRequest).subscribe({
          next: (res) =>{
              console.log(res)
              this.categorias = res;
              this.arrMeta = this.categorias.metadata;
              this.arrCategorias = this.categorias.categoriaResponse.categoria;
            for (let i = 0; i < this.arrMeta.length; i++) {
                if(this.arrMeta[i].codigo==="00"){
                  Swal.fire({
                      title: 'Categoria registrado!',
                      width: 800,
                      html:
                          '<div style="color:black;text-align:center"> <b style="font-size:20px">La categoria ha sido registrado con exito. El código generado es '+ this.arrCategorias[i].id+'.  </b></div> <br></br>' ,
                      icon: 'success',
                      confirmButtonColor: '#F07E26',
                      allowOutsideClick:false,
                      confirmButtonText: 'Aceptar'
                  }).then((result) => {
                      if (result.isConfirmed) {
                          this.frmCategoryDetails.enable();
                          this.router.navigate(['categories/list']);
                      }
                  })
                }
            }
          },
          error:(err) =>{
              console.error(err)
              Swal.fire('Error', 'Error al registrar la categoria', 'error');
          },
          complete:() =>{
              //
          },
        })
    }

  }

  cancelar(){
      this.router.navigate(['categories/list']);
  }

  findById(id:number){
      this.categoryService.findById(id).subscribe({
          next: (res:ICategory) =>{
            console.log(res)
            this.categorias = res;
            this.arrMeta = this.categorias.metadata;
            this.arrCategorias = this.categorias.categoriaResponse.categoria;
            for (let i = 0; i < this.arrMeta.length; i++) {
                if(this.arrMeta[i].codigo==="00"){
                  this.frmCategoryDetails.patchValue(this.arrCategorias[i])
                  //this.fp['categoryId'].setValue(this.arrCategorias[i].categoria.id)
                }
            }
          //this.frmCategoryDetails.patchValue(res)
          },
          error:(err) =>{
              console.error(err)
              Swal.fire('Error', 'Error al buscar la categoria', 'error');
          },
          complete:() =>{
              //
          },
        })

  }

  get fp(): { [key: string]: AbstractControl } {
    return this.frmCategoryDetails.controls;
  }

}
