class Customer {
    private static currentId = 1;
    id: number;
    name: string;
    email: string;
    phone: string;

    constructor(name: string, email: string, phone: string) {
        this.id = Customer.currentId++;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }

    getDetail(): string {
        return `ID: ${this.id}
        Tên khách hàng: ${this.name}
        Email: ${this.email}
        Số điện thoại: ${this.phone}`;
    }
}

abstract class Pet {
    private static currentId = 1;
    id: number;
    typePet: string;
    price: number;
    isAvailable: boolean;

    constructor(typePet: string, price: number, isAvailable: boolean) {
        this.id = Pet.currentId++;
        this.typePet = typePet;
        this.price = price;
        this.isAvailable = isAvailable;
    }

    sell() {
        this.isAvailable = false;
    }

    restock() {
        this.isAvailable = true;
    }

    abstract calculateTotalPrice(quantity: number): number;
    abstract getSpecialCareInstruction(): string[];
    abstract getOriginInfo(): string;
}

class Dog extends Pet {
    getSpecialCareInstruction(): string[] {
        return ["Dắt đi dạo hằng ngày", "Tiêm phòng định kỳ"];
    }
    getOriginInfo(): string {
        return "Chó thuần chủng, trại nhân giống uy tín";
    }
    calculateTotalPrice(quantity: number): number {
        return this.price * quantity;
    }
}

class Cat extends Pet {
    getSpecialCareInstruction(): string[] {
        return ["Dọn khay cát thường xuyên", "Tiêm phòng định kỳ"];
    }
    getOriginInfo(): string {
        return "Mèo nhà lai, thân thiện";
    }
    calculateTotalPrice(quantity: number): number {
        return this.price * quantity;
    }
}

class Bird extends Pet {
    getSpecialCareInstruction(): string[] {
        return ["Cho ăn hạt và trái cây", "Giữ lồng sạch sẽ"];
    }
    getOriginInfo(): string {
        return "Nhập khẩu từ vùng nhiệt đới";
    }
    calculateTotalPrice(quantity: number): number {
        return this.price * quantity;
    }
}

class Sale {
    private static currentId = 1;
    saleId: number;
    customer: Customer;
    pet: Pet[];
    quantity: number;
    totalPrice: number;

    constructor(customer: Customer, pet: Pet[], quantity: number, totalPrice: number) {
        this.saleId = Sale.currentId++;
        this.customer = customer;
        this.pet = pet;
        this.quantity = quantity;
        this.totalPrice = totalPrice;
    }

    getDetail(): string {
        return `Mã giao dịch: ${this.saleId}
        Tên khách hàng: ${this.customer.name}
        Thú cưng: ${this.pet.map(p => `${p.typePet}(ID:${p.id})`).join(", ")}
        Số lượng: ${this.quantity}
        Tổng giá: ${this.totalPrice}`;
    }
}

class PetShop {
    pets: Pet[];
    customers: Customer[];
    sales: Sale[];

    constructor() {
        this.pets = [];
        this.customers = [];
        this.sales = [];
    }

    addPet(): void {
        const types = prompt("1.Dog | 2.Cat | 3.Bird") || "";
        const price = Number(prompt("Nhập giá bán:") || "0");
        const isAvailable = true;
        if (types === "1") {
            this.pets.push(new Dog("Dog", price, isAvailable));
        } else if (types === "2") {
            this.pets.push(new Cat("Cat", price, isAvailable));
        } else if (types === "3") {
            this.pets.push(new Bird("Bird", price, isAvailable));
        } else {
            alert("Loại thú cưng không hợp lệ!");
        }
    }

    addCustomer(): void {
        const name = prompt("Nhập tên:") || "";
        const email = prompt("Nhập email:") || "";
        const phone = prompt("Nhập số điện thoại:") || "";
        const newCus = new Customer(name, email, phone);
        this.customers.push(newCus);
        alert("Thêm khách hàng thành công:\n" + newCus.getDetail());
    }

    sellPet(): void {
        const customerId = Number(prompt("Nhập ID khách hàng:") || "0");
        const petId = Number(prompt("Nhập ID thú cưng:") || "0");
        const quantity = Number(prompt("Nhập số lượng:") || "1");

        const customer = this.customers.find(c => c.id === customerId);
        const pet = this.pets.find(p => p.id === petId);

        if (!customer) {
            alert("Không tìm thấy khách hàng!");
            return;
        }
        if (!pet || !pet.isAvailable) {
            alert("Thú cưng không tồn tại hoặc đã bán hết!");
            return;
        }

        const totalPrice = pet.calculateTotalPrice(quantity);
        const sale = new Sale(customer, [pet], quantity, totalPrice);
        this.sales.push(sale);
        pet.sell();
        alert("Bán thành công!\n" + sale.getDetail());
    }

    restockPet(): void {
        const petId = Number(prompt("Nhập ID thú cưng cần nhập lại:") || "0");
        const pet = this.pets.find(p => p.id === petId);
        if (pet) {
            pet.restock();
            alert(`Đã nhập lại hàng cho thú ID ${petId}`);
        } else {
            alert("Không tìm thấy thú cưng!");
        }
    }

    listAvailablePets(): void {
        const list = this.pets.filter(p => p.isAvailable);
        if (list.length === 0) {
            alert("Không có thú cưng nào còn hàng.");
            return;
        }
        alert("===== THÚ CÒN HÀNG =====\n" +
            list.map(p => `ID: ${p.id}, Loại: ${p.typePet}, Giá: ${p.price}`).join("\n"));
    }

    listCustomerPurchases(): void {
        const id = Number(prompt("Nhập ID khách hàng:") || "0");
        const sales = this.sales.filter(s => s.customer.id === id);
        if (sales.length === 0) {
            alert("Khách hàng chưa mua gì.");
            return;
        }
        alert("===== GIAO DỊCH =====\n" + sales.map(s => s.getDetail()).join("\n\n"));
    }

    calculateTotalRevenue(): void {
        const revenue = this.sales.reduce((sum, s) => sum + s.totalPrice, 0);
        alert("Tổng doanh thu: " + revenue);
    }

    getPetCareAndOrigin(): void {
        const id = Number(prompt("Nhập ID thú cưng:") || "0");
        const pet = this.pets.find(p => p.id === id);
        if (!pet) {
            alert("Không tìm thấy thú cưng!");
            return;
        }
        alert("Hướng dẫn chăm sóc:\n" + pet.getSpecialCareInstruction().join(", ") +
              "\nNguồn gốc: " + pet.getOriginInfo());
    }
}

const shop = new PetShop();
let choice: string;

do {
    choice = prompt(`===== MENU =====
1. Thêm khách hàng
2. Thêm thú cưng
3. Bán thú cưng
4. Nhập lại hàng
5. Danh sách thú còn hàng
6. Giao dịch của khách hàng
7. Tổng doanh thu
8. Đếm số lượng từng loại thú
9. Tìm kiếm và hiển thị thông tin bằng mã định danh
10. Hướng dẫn chăm sóc & nguồn gốc
11. Thoát`) || "";

    switch (choice) {
        case "1":
            shop.addCustomer(); 
            break;
        case "2":
            shop.addPet();
            break;
        case "3":
            shop.sellPet();
            break;
        case "4":
            shop.restockPet();
            break;
        case "5":
            shop.listAvailablePets(); 
            break;
        case "6":
            shop.listCustomerPurchases();
            break;
        case "7":
            shop.calculateTotalRevenue();
            break;
        case "10":
            shop.getPetCareAndOrigin(); 
            break;
        case "11":
            alert("Thoát chương trình"); 
            break;
        default:
            alert("Lựa chọn không hợp lệ");
    }
} while (choice !== "11");