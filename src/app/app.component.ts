import { Component, OnInit } from '@angular/core';
import { Firestore, collectionData, collection, doc, updateDoc, addDoc, deleteDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  users: any[] = [];

  // 🔐 control acceso
  passwordInput: string = '';
  accessGranted: boolean = false;
  correctPassword: string = 'admin123';

  // 🆕 nuevo usuario
  newUser = {
    first_name: '',
    last_name: '',
    age: null
  };

  constructor(private firestore: Firestore) {}

  ngOnInit() {
    const usersCollection = collection(this.firestore, 'test');
    collectionData(usersCollection, { idField: 'id' })
      .subscribe(data => {
        this.users = data;
      });
  }

  checkPassword() {
    if (this.passwordInput === this.correctPassword) {
      this.accessGranted = true;
    } else {
      alert('Contraseña incorrecta');
    }
  }

  async updateUser(user: any) {
    const userDoc = doc(this.firestore, `test/${user.id}`);
    await updateDoc(userDoc, {
      first_name: user.first_name,
      last_name: user.last_name,
      age: user.age
    });

    alert("Actualizado correctamente");
  }

  async addUser() {
    const usersCollection = collection(this.firestore, 'test');
    await addDoc(usersCollection, this.newUser);

    this.newUser = { first_name: '', last_name: '', age: null };
    alert("Usuario agregado");
  }

  async deleteUser(user: any) {

    const confirmDelete = confirm('¿Estás seguro que deseas eliminar este usuario?');

    if (!confirmDelete) return;

    const password = prompt('Ingrese la contraseña para confirmar eliminación');

    if (password !== this.correctPassword) {
      alert('Contraseña incorrecta');
      return;
    }

    try {
      const userDoc = doc(this.firestore, `test/${user.id}`);
      await deleteDoc(userDoc);
      alert('Usuario eliminado correctamente');
    } catch (error) {
      console.error(error);
      alert('Error al eliminar usuario');
    }
  }

  logout() {
    this.accessGranted = false;
    this.passwordInput = '';
  }
}