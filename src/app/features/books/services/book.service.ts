import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { IBook } from '../models/ibook';
import { IBookRequest } from '../models/ibook-request';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  constructor() { }

  uri=`${environment.API_BASE}/v1/libros`
  //uriCategoria=`${environment.API_BASE}/v1/libros/lst`
  uriCategoria=`${environment.API_BASE}/v1/libros/listar`
  uriCategoriaNombre=`${environment.API_BASE}/v1/libros/listado`
  //     https://api.escuelajs.co/api/v1/products/?title=Sleek

   // DI - inject
  private httpClient=inject(HttpClient)

  getAll():Observable<IBook[]>{
    return this.httpClient.get<IBook[]>(this.uri);
  }

  findByCategoryTitle(categoryId:number):Observable<IBook[]>{

    //const luri=this.uri+'/?title='+title
    let luri='';
    if(categoryId==0){
      //luri=`${this.uri}/?title=${title}`
    }else{
      luri=`${this.uri}/${categoryId}`
    }
    console.log(luri)
    return this.httpClient.get<IBook[]>(luri);
  }

  save(iBookRequest:IBookRequest):Observable<IBook>{
    return this.httpClient.post<IBook>(this.uri,iBookRequest);
  }

  update(id:number,iBookRequest:IBookRequest):Observable<IBook>{
    const lurl=`${this.uri}/${id}`
    console.log(lurl)
      return this.httpClient.put<IBook>(lurl,iBookRequest);
  }

  delete(id:number):Observable<boolean>{
    const lurl=`${this.uri}/${id}`
    console.log(lurl)
    return this.httpClient.delete<boolean>(lurl);
  }

  findById(id:number):Observable<IBook>{
    const lurl=`${this.uri}/${id}`
    return this.httpClient.get<IBook>(lurl);
  }

  findByIdCategoria(id:number):Observable<IBook>{
    const lurl=`${this.uriCategoria}/${id}`
    return this.httpClient.get<IBook>(lurl);
  }

  findByCategoryName(categoryId:number, nombre:string):Observable<IBook[]>{

    let luri='';
    if(categoryId==0){
      luri=`${this.uriCategoria}/${nombre}`
    }else{
      luri=`${this.uriCategoriaNombre}/${categoryId}/${nombre}`
    }
    console.log(luri)
    return this.httpClient.get<IBook[]>(luri);
  }
}
