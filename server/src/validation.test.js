import test from 'node:test';
import assert from 'node:assert/strict';
import {bikeInput,enquiryInput} from './validation.js';
import {bikes} from './data/bikes.js';
test('sample inventory satisfies bike contract',()=>{for(const bike of bikes)assert.equal(bikeInput.safeParse(bike).success,true)});
test('reject invalid prices and insecure image URLs',()=>{assert.equal(bikeInput.safeParse({...bikes[0],price:-100}).success,false);assert.equal(bikeInput.safeParse({...bikes[0],image:'javascript:alert(1)'}).success,false)});
test('availability accepts available or sold and defaults older bikes to available',()=>{assert.equal(bikeInput.parse(bikes[0]).status,'available');assert.equal(bikeInput.parse({...bikes[0],status:'sold'}).status,'sold');assert.equal(bikeInput.safeParse({...bikes[0],status:'unknown'}).success,false)});
test('new arrival is an independent admin flag and defaults off',()=>{assert.equal(bikeInput.parse(bikes[0]).newArrival,false);assert.equal(bikeInput.parse({...bikes[0],featured:false,newArrival:true}).newArrival,true);assert.equal(bikeInput.safeParse({...bikes[0],newArrival:'yes'}).success,false)});
test('enquiries require contactable customer details',()=>{assert.equal(enquiryInput.safeParse({name:'Ali',email:'ali@example.com',phone:'9876543210',bike:'Ducati',bikeSlug:'ducati-panigale-v4'}).success,true);assert.equal(enquiryInput.safeParse({name:'A',email:'invalid',phone:'123',bike:'Ducati'}).success,false)});
