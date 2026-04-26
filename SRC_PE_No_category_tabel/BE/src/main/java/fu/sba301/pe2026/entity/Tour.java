package fu.sba301.pe2026.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "tour")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Tour {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long tourId;

    @Column(name = "tour_name", length = 100, nullable = false)
    private String tourName;

    @Column(name = "destination", length = 100, nullable = false)
    private String destination;

    @Column(name = "price")
    private double price;
}
