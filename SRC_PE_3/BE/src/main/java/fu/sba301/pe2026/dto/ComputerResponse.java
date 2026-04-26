package fu.sba301.pe2026.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ComputerResponse {
    private Long computerId;
    private String computerName;
    private String brand;
    private double price;
    private int ram;
    private int storage;
    private String categoryName;
}
