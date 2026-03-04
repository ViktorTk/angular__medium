import { Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { AuthModule } from './auth/auth.module'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AuthModule],
  templateUrl: './app.html',
})
export class App {}
