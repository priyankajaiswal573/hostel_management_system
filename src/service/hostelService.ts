import { Rooms } from "../model/rooms";
import { Residence } from "../model/residence";
import { roomsAvailable } from "../data/roomsData";
export class HostelService {
    private rooms:Rooms[]=[];
    private residents:Residence[]=[];
    constructor(){

    }
    loadData():void{
        const storedRooms=localStorage.getItem("rooms");
        const storedResidents=localStorage.getItem("residents");
        console.log(storedRooms);
        console.log(storedResidents);
    }
}