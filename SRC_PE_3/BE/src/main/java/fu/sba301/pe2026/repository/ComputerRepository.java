package fu.sba301.pe2026.repository;

import fu.sba301.pe2026.entity.Computer;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ComputerRepository extends JpaRepository<Computer, Long> {
    @Query("SELECT c FROM Computer c WHERE " +
            "(:keyword IS NULL OR LOWER(c.computerName) LIKE LOWER(CONCAT('%', :keyword, '%'))) AND " +
            "(:categoryId IS NULL OR c.computerCategory.id = :categoryId)")
    Page<Computer> searchComputers(@Param("keyword") String keyword, @Param("categoryId") Long categoryId, Pageable pageable);
}
