import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';
import { MyContact } from 'src/models/myContact';




@Component({
  selector: 'app-edit-contact',
  templateUrl: './edit-contact.component.html',
  styleUrls: ['./edit-contact.component.css']
})
export class EditContactComponent implements OnInit {
contactId:string=''
contact:MyContact={}
allGroups:any=[]
constructor(private editContactActivateRouter:ActivatedRoute,private api:ApiService,private editContactRouter:Router){

}
ngOnInit(): void {
  this.editContactActivateRouter.params
  .subscribe((data: any) => {
    this.contactId = data.id
    console.log(this.contactId);

    this.api.viewContact(this.contactId)
    .subscribe((result: any) => {
      this.contact = result
      if (!this.contact.groupId) {
        this.contact.groupId = '';
      }
      console.log("Fetched Contact:", this.contact);
    });
  })
  this.api.allGroups()
  .subscribe((groups:any)=>{
    console.log(groups);
    this.allGroups=groups
    
  })
}
  editContact(contact:MyContact){
    if (!contact.groupId) {
      contact.groupId = '';
    }
    this.api.updateContact(this.contactId,contact)
    .subscribe((result:any)=>{
    alert('contact successfull updated')
    this.editContactRouter.navigateByUrl(''); 

    })
}
}