import { Routes } from '@angular/router';
import { AppComponent } from '../app.component';
import { BookListComponent } from '../features/books/components/book-list/book-list.component';
import { CategoryListComponent } from '../features/categories/components/category-list/category-list.component';
import { HomeComponent } from './home/home.component';
import { BookDetailsComponent } from '../features/books/components/book-details/book-details.component';
import { CategoryDetailsComponent } from '../features/categories/components/category-details/category-details.component';

export const HOME_ROUTES: Routes = [

  {
    path:'',
    component:HomeComponent,
    children:[
              {
            path:'',
            component:BookListComponent

          },
        {
            path:'books/list',
            component:BookListComponent

          },

          {
            path:'books/details',
            component:BookDetailsComponent

          },

          {
            path:'books/details/:id',
            component:BookDetailsComponent

          },
          {
            path:'categories/list',
            component:CategoryListComponent

          },
          {
            path:'categories/details',
            component:CategoryDetailsComponent

          },
          {
            path:'categories/details/:id',
            component:CategoryDetailsComponent

          }/*,

          {
            path:'categories/card/list',
            component:CategoryCardListComponent

          }*/

    ]

  },


];
