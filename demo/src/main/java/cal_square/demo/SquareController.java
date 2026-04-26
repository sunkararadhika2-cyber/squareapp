package cal_square.demo; // Ensure this matches your package structure

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/square")
@CrossOrigin(origins = "http://localhost:5173") 
public class SquareController {

    @GetMapping("/area")
    public double calculateArea(@RequestParam double side) {
        return side * side;
    }
}