package fu.sba301.pe2026.service;

import fu.sba301.pe2026.dto.PageResponse;
import fu.sba301.pe2026.dto.TourRequest;
import fu.sba301.pe2026.dto.TourResponse;

public interface TourService {
    PageResponse<TourResponse> searchTours(String keyword, String destination, int page, int size, String sortField, String sortDir);
    TourResponse getTourById(Long id);
    TourResponse createTour(TourRequest request);
    TourResponse updateTour(Long id, TourRequest request);
    void deleteTour(Long id);
}
