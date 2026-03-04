import { NgModule } from '@angular/core'
import { CommonModule } from '@angular/common'
import { RegisterComponents } from './components/register/register.components'
import { Routes, RouterModule } from '@angular/router'

const routes: Routes = [
  {
    path: 'register',
    component: RegisterComponents,
  },
]

@NgModule({
  imports: [CommonModule, RegisterComponents, RouterModule.forChild(routes)],
  declarations: [],
  exports: [RegisterComponents],
})
export class AuthModule {}
