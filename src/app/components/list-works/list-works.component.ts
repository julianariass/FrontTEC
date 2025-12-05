import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { WorksService, Work } from "../../services/tec.service"; 

@Component({
  selector: "app-list-works",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./list-works.component.html",
  styleUrls: ["./list-works.component.css"],
})
export class ListWorksComponent implements OnInit {
  works: Work[] = [];

  constructor(private worksService: WorksService) {}

  ngOnInit(): void {
    this.worksService.getWorks().subscribe({
      next: (data: Work[]) => { 
        this.works = data;
        console.log('Works cargados:', data);
      },
      error: (err: any) => {
        console.error("Error fetching works:", err);
      }
    });
  }
}
