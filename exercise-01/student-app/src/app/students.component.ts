import { Component } from '@angular/core';

@Component({
    selector: 'students',
    standalone: false,
    template: `<h2>{{ getTitle() }} <hr> {{ getCurrectDate() }}</h2>`
})
export class StudentsComponent {
    title = 'My List of Students';

    getTitle() {
        return this.title;
    }

    getCurrectDate() {
        return `Today is ${new Date().toLocaleDateString()}`;
    }
}