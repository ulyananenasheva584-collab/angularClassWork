import { Component, signal } from '@angular/core';
import { Todo } from '../../../types/types';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-page',
  imports: [FormsModule],
  templateUrl: './todo-page.html',
  styleUrl: './todo-page.css',
})
export class TodoPage {

  input = signal('')

  todos = signal<Todo[]>([])

  toggleTodo(id: number){
    this.todos.update(prevTodos =>
      prevTodos.map(todo =>{
        if(todo.id === id){
          return{ ...todo, completed: !todo.completed}
        }
        return todo
      })
    )
  }

  addTodo(){
    const newTodo: Todo = {
      id: Date.now(),
      title: this.input(),
      completed: false
    }

    this.todos.update(prev => [...prev, newTodo])
    this.input.set('')
  }

  removeTodo(id:number){
    this.todos.update(prev => prev.filter(todo =>todo.id !== id))
  }

}
