//import express from 'express'
const express = require('express');

function add(x, y) {
    return x + y;
}

function subtract(x, y) {
    return x - y;
}

module.exports = {
    addition: add,
    subtraction: subtract
};