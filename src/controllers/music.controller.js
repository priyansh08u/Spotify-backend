const musicModel = require('../models/music.model');
const { uploadFile } = require('../services/storage.service')
const albumModel = require('../models/album.model')
const jwt = require('jsonwebtoken')


async function createMusic(req, res) {
    
    const {title} = req.body ;
    const file = req.file;

    const result = await uploadFile(
       file.buffer.toString('base64')
    )
   
    const music = await musicModel.create({
        uri: result.url,
        title,
        artist: req.user.id
    })
  
    return res.status(201).json({
        message: "music is created sucessfully",
        music,
          
    })   
  }

async function createAlbum(req, res) {

    const { title, musics } = req.body 

    const album = await albumModel.create({
      title,
      musics,
      artist: req.user.id
    })

    res.status(201).json({
      message: "album created sucessfully",
      album
    })
  }


async function getAllMusics(req, res){

  const musics = await musicModel.find().limit(10).populate("artist")

  res.status(200).json({
    message: "music fetched sucessfully",
    musics,
  })
}


async function getAllAlbums(req, res) {
  
  const albums = await albumModel.find().select("title artist").populate("artist", "username email").populate("musics")
  
  res.status(401).json({
    message: "albums fetched sucessfully",
    albums: albums,

  })
  
}

async function getAlbumById(req, res) {
  
  const albumId = req.params.albumId;

  const album = await albumModel.findById(albumId).populate("artist", "username email")
  
  return res.status(200).json({
    message: "Album fetched sucessfully",
    album: album,
  })
}

module.exports = { createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumById }