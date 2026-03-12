'use client'
import { useReducer } from "react";
import Card from "./Card";
export default function CardPanel(){

const ratingReducer = (
    ratingMap: Map<string, number>,
    action:{type:string,venueName:string, rating?:number}
)=>{
    const newMap = new Map(ratingMap)
    switch(action.type){

        case "add":{
            newMap.set(action.venueName, action.rating ?? 0)
            return newMap
        }

        case "remove":{
            newMap.delete(action.venueName)
            return newMap
        }

        default:
            return ratingMap
    }
}

const [venueRatings, dispatchRating] = useReducer(
    ratingReducer,
    new Map<string, number>([
        ["The Bloom Pavilion",0],
        ["Spark Space",0],
        ["The Grand Table",0]
    ])
)

    return(
        <div>
            <div style={{margin:"20px" , display : "flex" ,flexDirection : "row",flexWrap:"wrap" , justifyContent:"space-around" ,alignContent:"space-around"}}>
                   
            <Card
            venueName="The Bloom Pavilion"
            imgSrc="/img/bloom.jpg"
            rating={venueRatings.get("The Bloom Pavilion") || 0}
            onRatingChange={(venue:string,value:number)=>{
            dispatchRating({type:'add' , venueName:venue,rating:value})
            }}
            />

            <Card
            venueName="Spark Space"
            imgSrc="/img/sparkspace.jpg"
            rating={venueRatings.get("Spark Space") || 0}
            onRatingChange={(venue:string,value:number)=>{
            dispatchRating({type:'add' ,venueName:venue,rating:value})
            }}
            />

            <Card
            venueName="The Grand Table"
            imgSrc="/img/grandtable.jpg"
            rating={venueRatings.get("The Grand Table") || 0}
            onRatingChange={(venue:string,value:number)=>{
            dispatchRating({type:'add' ,venueName:venue,rating:value})
            }}
            />
                      
                    </div>
                    <div className="w-full text-xl font-medium">Venue List with Ratings : {venueRatings.size}</div>
                    {Array.from(venueRatings).map(([venue,rating])=>(
                    <div key={venue} data-testid={venue}
                    onClick={()=>dispatchRating({type:'remove',venueName:venue})}>
                        
                    {venue} Rating : {rating}
                    </div>
                    ))}

        </div>
    );
}