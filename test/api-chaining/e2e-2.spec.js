const axios = require("axios");
const { expect } = require("chai");
const config = require("../../src/config/config")
const { createBooking } = require("../../src/clients/booking.client");
const { generateBookingPayload } = require("../../src/helpers/data.helper");

let authToken = ""
let bookId = ""

describe("End to End Testing API Resftul Booker", ()=> {
    it("Auth, Get Token", async() =>{
        // const res = await axios.post("https://restful-booker.herokuapp.com/auth", {
        //     "username" : "admin",
        //     "password" : "password123"
        // })
        const res = await axios.post(`${config.baseURL}/auth`, {
            username: config.username,
            password: config.password
        })
        
        console.log("response", res.data);
        expect(res.status).to.equal(200);
        expect(res.data).to.have.property("token");
        expect(res.data.token).to.be.a("string");

        // get token and store it into variable
        console.log("Current Token :", authToken = res.data.token);
    })

    it("Create a Booking", async() =>{
        // const res = await axios.post("https://restful-booker.herokuapp.com/booking", {
        //         "firstname" : "Jim",
        //         "lastname" : "Brown",
        //         "totalprice" : 111,
        //         "depositpaid" : true,
        //         "bookingdates" : {
        //             "checkin" : "2018-01-01",
        //             "checkout" : "2019-01-01"
        //         },
        //         "additionalneeds" : "Breakfast"
        //     },
        //     {
        //         headers: {
        //             "Accept": "application/json",
        //             "Content-Type": "application/json"
        //             }
        //     }
        // )
        const payload = generateBookingPayload()
        const res = await createBooking(payload)

        expect(res.status).to.equal(200);
        expect(res.data).to.have.property("bookingid");
        expect(res.data).to.have.property("booking");
        expect(res.data.booking.firstname).to.equal(payload.firstname);
        expect(res.data.booking.lastname).to.equal(payload.lastname);

        // get bookingId and store it into variable
        console.log("Booking Id :", bookId = res.data.bookingid);
    })

    it.skip("Get a Booking by Id", async() =>{
        const res = await axios.get(`https://restful-booker.herokuapp.com/booking/${bookId}`, {
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                    }
            })
        console.log("response", res.data);
        expect(res.status).to.equal(200);
    })

    it.skip("Update a Booking by Id", async() =>{
        const res = await axios.put(`https://restful-booker.herokuapp.com/booking/${bookId}`, {
                "firstname" : "Jim",
                "lastname" : "Carry",
                "totalprice" : 111,
                "depositpaid" : true,
                "bookingdates" : {
                    "checkin" : "2018-01-01",
                    "checkout" : "2019-01-01"
                },
                "additionalneeds" : "Breakfast"
            },
            {
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                    "Cookie": `token=${authToken}` 
                    }
            }
        )
        console.log("response", res.data);
        expect(res.status).to.equal(200);
        expect(res.data.lastname).to.equal("Carry");
    })

    it.skip("Delete a Booking by Id", async() =>{
        const res = await axios.delete(`https://restful-booker.herokuapp.com/booking/${bookId}`, {
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                    "Cookie": `token=${authToken}` 
                    }
            })
        console.log("response", res.data);
        expect(res.status).to.equal(201);
    })
})