package fu.sba301.pe2026.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductRequest {
    private String ProductName;
    private double price;
    private int quantity;
    private String manufacturer;
    private Date productionDate;
    private Date importDate;
    private Long categoryId;
}

