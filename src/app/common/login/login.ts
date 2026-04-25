import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import { MatFormFieldModule } from "@angular/material/form-field";


@Component({
  selector: 'app-login',
  imports: [MatButtonModule, MatFormFieldModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

}
