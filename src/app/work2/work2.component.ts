import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-work2',
  templateUrl: './work2.component.html',
  styleUrls: ['./work2.component.scss']
})
export class Work2Component implements OnInit {

  constructor(private http:HttpClient) { }

  ngOnInit(): void {
    this.callApi(); // เอาไว้รัน API อัติโนมัติ
  }

  daylist=[
    {day:'จันทร์',col:'เหลือง'},
    {day:'อังคาร',col:'ชมพู'},
    {day:'พุธ',col:'เขียว'},
    {day:'พฤหัสบดี',col:'ส้ม'},
    {day:'ศุกร์',col:'ฟ้า'},
    {day:'เสาร์',col:'ม่วง'},
    {day:'อาทิตย์',col:'แดง'},
  ];

  dataList:any=[];

  callApi(){
    this.http.get(
      'https://jsonplaceholder.typicode.com/posts',{}
    ).toPromise().then((response)=>{
      console.log(response);
      this.dataList = response;
    });
  }

  // let params = {id:1,title:'angular'}

  // this.http.post<any>(
  //   environment.rdVatVsrServiceUrl+'/regisration/updateStatusVsr',params)
  //   .toPromise()
  //   .then((response)=>{
  //     console.log(response);
  // });

  

}
