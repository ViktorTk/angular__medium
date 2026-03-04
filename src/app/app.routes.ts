import { Routes } from '@angular/router'
import { RegisterComponents } from './auth/components/register/register.components'

export const routes: Routes = [
  {
    path: 'auth', // Префикс для всех маршрутов модуля
    loadChildren: () => import('./auth/auth.module').then((m) => m.AuthModule),
  },
]
