import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ICategory } from '../models/icategory';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  uri=`${environment.API_BASE}/v1/categorias`
  uriDescription=`${environment.API_BASE}/v1/categorias/lst`
   // DI - inject
  private httpClient=inject(HttpClient)

  getAll():Observable<ICategory[]>{
    return this.httpClient.get<ICategory[]>(this.uri);
  }

  findCategoriesDescription(descripcion?:string | null):Observable<any>{
    let urll

    if(descripcion){
      urll=`${this.uriDescription}/${descripcion}`
    }else{
      urll=this.uri;
    }
    console.log(urll)
      return this.httpClient.get<ICategory[]>(urll);
  }

  save(categoryRequest:any):Observable<ICategory>{
    console.log(categoryRequest)
    return this.httpClient.post<ICategory>(this.uri,categoryRequest);
  }

  update(id:number,categoryRequest:any):Observable<ICategory>{
    const lurl=`${this.uri}/${id}`
    console.log(lurl)
    console.log(categoryRequest)
    return this.httpClient.put<ICategory>(lurl,categoryRequest);
  }

  delete(id:number):Observable<boolean>{
    const lurl=`${this.uri}/${id}`
    console.log(lurl)
    return this.httpClient.delete<boolean>(lurl);
  }

  findById(id:number):Observable<ICategory>{
    const lurl=`${this.uri}/${id}`
      return this.httpClient.get<ICategory>(lurl);
  }
}
