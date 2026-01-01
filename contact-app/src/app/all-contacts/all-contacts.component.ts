import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-all-contacts',
  templateUrl: './all-contacts.component.html',
  styleUrls: ['./all-contacts.component.css']
})
export class AllContactsComponent implements OnInit{
// to hold all contact data from api
  allContacts:any=[]
  
  loginDetails:any;
  searchKey:string=''
  constructor(private api:ApiService){
    this.loginDetails= new Date()

  }
  ngOnInit(): void {
   this.getAllContact()
  }

   // api get to all contact
   getAllContact(){
   this.api.allContacts()
   .subscribe((result:any)=>{
     console.log(result);
     this.allContacts=result
   })
  }

  deleteContact(contactId:any){
    this.api.deleteContact(contactId)
    .subscribe((data:any)=>{
      // window.location.reload()
      this.getAllContact()
    })
  }
}
