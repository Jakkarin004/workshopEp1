import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-onework',
  templateUrl: './onework.component.html',
  styleUrls: ['./onework.component.scss']
})
export class OneworkComponent implements OnInit {

  constructor() { }

  firstname:string='';
  lastname:string='';
  date1:Date = new Date();

  properties:any = {
    "title":"Example Angular",
    "subject":"Angualar Controllers"
  }

  number: number[] = [3,6,7,8,1];

  ngOnInit(): void {
  }

  onClickSuccessBtn(str:string){
    alert(str+" "+this.firstname +" "+this.lastname+" successful");
  }

  value1:FormControl =  new FormControl();

  myFormGroup = new FormGroup({
    valueGroup1: new FormControl(),
    valueGroup2: new FormControl(),
  })

@ViewChild('jakkarin') jakkarin!:ModalDirective;
  openModal(){
    this.jakkarin.show();
  }
  closeModal(){
    this.jakkarin.hide();
  }

  

  // let params = {id:1,title:'angular'}

  // this.http.post<any>(
  //   environment.rdVatVsrServiceUrl+'/regisration/updateStatusVsr',params)
  //   .toPromise()
  //   .then((response)=>{
  //     console.log(response);
  // });
}
