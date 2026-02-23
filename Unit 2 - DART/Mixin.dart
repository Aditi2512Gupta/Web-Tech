
// Multiple Inheritance

mixin Runner {
  void run() => print("Running...");
}

mixin Swimmer {
  void swim() => print("Swimming...");
}

// mixin Swimmer {
//   void swim() {
//     print("Swimming...");
//   }
// }

class Athelet with Runner, Swimmer {}

// main() {
//   Athelet a = new Athelet();
//   a.swim();
//   a.run();
// }


// -------------- FUTURE ---------------
Future<String> fetchData() {
  return Future.delayed(
    Duration(seconds: 2),
    () => "Data fetched!",
  );
} 

// void main() async {
//   print("Fetching data...");
//   String result = await fetchData();
//   print(result);  
// }


// Inheritance:
// Create a Vehicle class. Inherit a Car class that adds a property like model or speed.
// Write a method that prints basic vehicle info and car info.

class Vehicle {
  String brand;

  Vehicle(this.brand);

  void vehicleInfo() {
    print("Brand: $brand");
  }
}

class Car extends Vehicle {
  String model;
  int speed;

  Car(String brand, this.model, this.speed) : super(brand);

  void carInfo() {
    vehicleInfo();
    print("Model: $model");
    print("Speed: $speed km/h");
  }
}

void main() {
  Car c = Car("Toyota", "Fortuner", 180);
  c.carInfo();
}