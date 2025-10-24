
import { loggedInUserId } from "@core/mock-data";
import { UserDashboard } from "../interfaces";

export const userDashboardsData: UserDashboard[] = [
  {
    id: loggedInUserId,
    number: "E008",
    name: "Hannah Smoterich-Barrowsmith",
    team: "General worker",
    totalEarnings: 13140.68,
    totalDeductions: 12000.0,
    netTotal: 1140.68,
    uif: 35.32,
    paye: 0.0,
    earnings: [
      {
        id: 1,
        name: "Drafting",
        description: "Lorem ipsum dolor",
        type: "Group 1",
        quantity: 3,
        rate: 20.0,
        hasError: true
      },
      {
        id: 2,
        name: "Driving",
        description: "--",
        type: "Group 1",
        quantity: 4,
        rate: null,
        hasError: false
      },
      {
        id: 3,
        name: "Cutting",
        description: "--",
        type: "Group 2",
        quantity: 6,
        rate: null,
        hasError: true
      },
      {
        id: 4,
        name: "Task 1",
        description: "Lorem ipsum dolor",
        type: "Group 3",
        quantity: 3,
        rate: 400.0,
        hasError: false
      },
      {
        id: 5,
        name: "Task 2",
        description: "-",
        type: "Group 2",
        quantity: 4,
        rate: 599.0,
        hasError: false
      },
      {
        id: 6,
        name: "Task 3",
        description: "Lorem ipsum dolor",
        type: "Group 3",
        quantity: 6,
        rate: 60.0,
        hasError: false
      },
      {
        id: 7,
        name: "Task 4",
        description: "Lorem ipsum dolor",
        type: "Group 2",
        quantity: 3,
        rate: 80.0,
        hasError: true
      },
      {
        id: 8,
        name: "Task 5",
        description: "Lorem ipsum dolor",
        type: "Group 1",
        quantity: 4,
        rate: 100.0,
        hasError: false
      }
    ]
  }
]