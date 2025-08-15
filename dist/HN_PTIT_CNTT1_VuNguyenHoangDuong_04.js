"use strict";
class Customer {
    constructor(name, email, phone) {
        this.id = Customer.currentId++;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    getDetail() {
        return `ID: ${this.id}
        Tên khách hàng: ${this.name}
        Email: ${this.email}
        Số điện thoại: ${this.phone}`;
    }
}
Customer.currentId = 1;
class Pet {
    constructor(typePet, price, isAvailable) {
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
}
Pet.currentId = 1;
class Dog extends Pet {
    getSpecialCareInstruction() {
        return ["Dắt đi dạo hằng ngày", "Tiêm phòng định kỳ"];
    }
    getOriginInfo() {
        return "Chó thuần chủng, trại nhân giống uy tín";
    }
    calculateTotalPrice(quantity) {
        return this.price * quantity;
    }
}
class Cat extends Pet {
    getSpecialCareInstruction() {
        return ["Dọn khay cát thường xuyên", "Tiêm phòng định kỳ"];
    }
    getOriginInfo() {
        return "Mèo nhà lai, thân thiện";
    }
    calculateTotalPrice(quantity) {
        return this.price * quantity;
    }
}
class Bird extends Pet {
    getSpecialCareInstruction() {
        return ["Cho ăn hạt và trái cây", "Giữ lồng sạch sẽ"];
    }
    getOriginInfo() {
        return "Nhập khẩu từ vùng nhiệt đới";
    }
    calculateTotalPrice(quantity) {
        return this.price * quantity;
    }
}
class Sale {
    constructor(customer, pet, quantity, totalPrice) {
        this.saleId = Sale.currentId++;
        this.customer = customer;
        this.pet = pet;
        this.quantity = quantity;
        this.totalPrice = totalPrice;
    }
    getDetail() {
        return `Mã giao dịch: ${this.saleId}
        Tên khách hàng: ${this.customer.name}
        Thú cưng: ${this.pet.map(p => `${p.typePet}(ID:${p.id})`).join(", ")}
        Số lượng: ${this.quantity}
        Tổng giá: ${this.totalPrice}`;
    }
}
Sale.currentId = 1;
class PetShop {
    constructor() {
        this.pets = [];
        this.customers = [];
        this.sales = [];
    }
    addPet() {
        const types = prompt("1.Dog | 2.Cat | 3.Bird") || "";
        const price = Number(prompt("Nhập giá bán:") || "0");
        const isAvailable = true;
        if (types === "1") {
            this.pets.push(new Dog("Dog", price, isAvailable));
        }
        else if (types === "2") {
            this.pets.push(new Cat("Cat", price, isAvailable));
        }
        else if (types === "3") {
            this.pets.push(new Bird("Bird", price, isAvailable));
        }
        else {
            alert("Loại thú cưng không hợp lệ!");
        }
    }
    addCustomer() {
        const name = prompt("Nhập tên:") || "";
        const email = prompt("Nhập email:") || "";
        const phone = prompt("Nhập số điện thoại:") || "";
        const newCus = new Customer(name, email, phone);
        this.customers.push(newCus);
        alert("Thêm khách hàng thành công:\n" + newCus.getDetail());
    }
    sellPet() {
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
    restockPet() {
        const petId = Number(prompt("Nhập ID thú cưng cần nhập lại:") || "0");
        const pet = this.pets.find(p => p.id === petId);
        if (pet) {
            pet.restock();
            alert(`Đã nhập lại hàng cho thú ID ${petId}`);
        }
        else {
            alert("Không tìm thấy thú cưng!");
        }
    }
    listAvailablePets() {
        const list = this.pets.filter(p => p.isAvailable);
        if (list.length === 0) {
            alert("Không có thú cưng nào còn hàng.");
            return;
        }
        alert("===== THÚ CÒN HÀNG =====\n" +
            list.map(p => `ID: ${p.id}, Loại: ${p.typePet}, Giá: ${p.price}`).join("\n"));
    }
    listCustomerPurchases() {
        const id = Number(prompt("Nhập ID khách hàng:") || "0");
        const sales = this.sales.filter(s => s.customer.id === id);
        if (sales.length === 0) {
            alert("Khách hàng chưa mua gì.");
            return;
        }
        alert("===== GIAO DỊCH =====\n" + sales.map(s => s.getDetail()).join("\n\n"));
    }
    calculateTotalRevenue() {
        const revenue = this.sales.reduce((sum, s) => sum + s.totalPrice, 0);
        alert("Tổng doanh thu: " + revenue);
    }
    getPetCareAndOrigin() {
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
let choice;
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
