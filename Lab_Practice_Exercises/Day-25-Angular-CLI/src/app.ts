import {Component} from '@angular/core';
@Component({selector:'app-header',template:'<h1>Student App</h1>'})
export class Header{}
@Component({selector:'app-footer',template:'<footer>WTN</footer>'})
export class Footer{}
@Component({selector:'app-root',imports:[Header,Footer],template:'<app-header/><p>Home / Student</p><app-footer/>'})
export class App{}
