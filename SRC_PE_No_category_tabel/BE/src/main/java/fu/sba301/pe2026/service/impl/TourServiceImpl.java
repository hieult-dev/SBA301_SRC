package fu.sba301.pe2026.service.impl;

import fu.sba301.pe2026.dto.PageResponse;
import fu.sba301.pe2026.dto.TourRequest;
import fu.sba301.pe2026.dto.TourResponse;
import fu.sba301.pe2026.entity.Tour;
import fu.sba301.pe2026.repository.TourRepository;
import fu.sba301.pe2026.service.TourService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TourServiceImpl implements TourService {

    private final TourRepository tourRepository;

    @Override
    public PageResponse<TourResponse> searchTours(String keyword, String destination, int page, int size, String sortField, String sortDir) {
        Sort sort = sortDir.equalsIgnoreCase(Sort.Direction.ASC.name()) ? Sort.by(sortField).ascending() :
                Sort.by(sortField).descending();

        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<Tour> tourPage = tourRepository.searchTours(keyword, destination, pageable);
        
        List<TourResponse> content = tourPage.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
                
        return new PageResponse<>(
                content,
                tourPage.getNumber(),
                tourPage.getSize(),
                tourPage.getTotalElements(),
                tourPage.getTotalPages(),
                tourPage.isFirst(),
                tourPage.isLast()
        );
    }

    @Override
    public TourResponse getTourById(Long id) {
        Tour tour = tourRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tour not found"));
        return mapToResponse(tour);
    }

    @Override
    public TourResponse createTour(TourRequest request) {
        Tour tour = new Tour();
        tour.setTourName(request.getTourName());
        tour.setDestination(request.getDestination());
        tour.setPrice(request.getPrice());
        
        Tour savedTour = tourRepository.save(tour);
        return mapToResponse(savedTour);
    }

    @Override
    public TourResponse updateTour(Long id, TourRequest request) {
        Tour tour = tourRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tour not found"));
                
        tour.setTourName(request.getTourName());
        tour.setDestination(request.getDestination());
        tour.setPrice(request.getPrice());
        
        Tour updatedTour = tourRepository.save(tour);
        return mapToResponse(updatedTour);
    }

    @Override
    public void deleteTour(Long id) {
        Tour tour = tourRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tour not found"));
        tourRepository.delete(tour);
    }

    private TourResponse mapToResponse(Tour tour) {
        return new TourResponse(
                tour.getTourId(),
                tour.getTourName(),
                tour.getDestination(),
                tour.getPrice()
        );
    }
}
