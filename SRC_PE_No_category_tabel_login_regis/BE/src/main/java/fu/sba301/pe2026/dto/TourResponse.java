package fu.sba301.pe2026.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TourResponse {
    private Long tourId;
    private String tourName;
    private String destination;
    private double price;
}
