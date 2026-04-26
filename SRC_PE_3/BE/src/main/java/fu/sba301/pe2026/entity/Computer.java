package fu.sba301.pe2026.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "computer")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Computer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long computerId;

    @Column(name = "name", length = 100, nullable = false)
    private String computerName;

    @Column(name = "brand", length = 50, nullable = false)
    private String brand;

    @Column(name = "price")
    private double price;

    @Column(name = "ram")
    private int ram;

    @Column(name = "storage")
    private int storage;

    @ManyToOne
    @JoinColumn(name = "category_id")
    private ComputerCategory computerCategory;
}
