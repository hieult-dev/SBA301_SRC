package fu.sba301.pe2026.controller;

import fu.sba301.pe2026.dto.PageResponse;
import fu.sba301.pe2026.dto.TourRequest;
import fu.sba301.pe2026.dto.TourResponse;
import fu.sba301.pe2026.service.TourService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tours")
@RequiredArgsConstructor
public class TourController {

    private final TourService tourService;

    @GetMapping("/search")
    public ResponseEntity<PageResponse<TourResponse>> searchTours(
            @RequestParam(name = "name", required = false) String keyword,
            @RequestParam(name = "destination", required = false) String destination,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "tourId") String sortField,
            @RequestParam(defaultValue = "asc") String sortDir) {
        return ResponseEntity
                .ok(tourService.searchTours(keyword, destination, page, size, sortField, sortDir));
    }

    @GetMapping("/{id}")
    public ResponseEntity<TourResponse> getTourById(@PathVariable Long id) {
        return ResponseEntity.ok(tourService.getTourById(id));
    }

    @PostMapping
    public ResponseEntity<TourResponse> createTour(@RequestBody TourRequest request) {
        return new ResponseEntity<>(tourService.createTour(request), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TourResponse> updateTour(@PathVariable Long id,
            @RequestBody TourRequest request) {
        return ResponseEntity.ok(tourService.updateTour(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTour(@PathVariable Long id) {
        tourService.deleteTour(id);
        return ResponseEntity.noContent().build();
    }
}
