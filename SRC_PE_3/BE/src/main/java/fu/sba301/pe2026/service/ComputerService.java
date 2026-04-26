package fu.sba301.pe2026.service;

import fu.sba301.pe2026.dto.ComputerRequest;
import fu.sba301.pe2026.dto.ComputerResponse;
import fu.sba301.pe2026.dto.PageResponse;

public interface ComputerService {
    PageResponse<ComputerResponse> searchComputers(String keyword, String categoryParam, int page, int size, String sortField, String sortDir);
    ComputerResponse getComputerById(Long id);
    ComputerResponse createComputer(ComputerRequest request);
    ComputerResponse updateComputer(Long id, ComputerRequest request);
    void deleteComputer(Long id);
}
