package com.example.demo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.example.demo.entity.Song;
import com.example.demo.repository.SongRepository;

@RestController
@RequestMapping("/api/songs")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:5173}")
public class SongController {

    private final SongRepository songRepository;

    public SongController(SongRepository songRepository) {
        this.songRepository = songRepository;
    }

    // Get all songs
    @GetMapping
    public List<Song> getAllSongs() {
        return songRepository.findAll();
    }

    // Add a new song
    @PostMapping
    public Song addSong(@RequestBody Song song) {
        return songRepository.save(song);
    }

    
    @PostMapping("/bulk")
    public List<Song> addMultipleSongs(@RequestBody List<Song> songs) {
        return songRepository.saveAll(songs);
    }
    // Delete a song
    @DeleteMapping("/{id}")
    public String deleteSong(@PathVariable Integer id) {
        songRepository.deleteById(id);
        return "Song deleted successfully!";
    }
    
    
    @PutMapping("/{id}/like")
    public Song likeSong(@PathVariable Integer id) {

        Song song = songRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Song not found"));

        song.setLiked(!song.isLiked());

        return songRepository.save(song);
    }
}