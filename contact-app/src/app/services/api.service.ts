import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  
  constructor(private http:HttpClient) { }
  
  //all contacts-to get all dontact data fromm api
  allContacts(){
    // http request to get all contacts
   return this.http.get('http://localhost:3000/contacts')
  }

// api to get particukar contact
  viewContact(contactId:string){
    return this.http.get('http://localhost:3000/contacts/'+contactId)

  }

  // api to get particular group name
  viewContactGroupName(groupId:string){
    return this.http.get('http://localhost:3000/groups/'+groupId)
  }
  // api call to get all group
  allGroups(){
    return this.http.get('http://localhost:3000/groups')
  }
// api call to add new contact detail to url
   addContact(contact:any){
    return this.http.post('http://localhost:3000/contacts',contact)
   }
   deleteContact(contactId:any){
    return this.http.delete('http://localhost:3000/contacts/'+contactId)
   }
   updateContact(contactId:string,contactBody:any){
    return this.http.put('http://localhost:3000/contacts/'+contactId,contactBody)

   }
}
