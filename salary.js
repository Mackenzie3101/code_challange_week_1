function salaryCalculator() {
    const basicSalary = parseFloat(prompt("Enter basic salary:"));
    const benefits = parseFloat(prompt("Enter benefits:"));

    if (isNaN(basicSalary) || isNaN(benefits)) {
        console.log("Invalid input.");
        return;
    }

    const grossSalary = basicSalary + benefits;

    const nssfDeduction = Math.min(grossSalary * 0.06, 360);

    function calculateNHIF(gross) {
        if (gross <= 5999) return 150;
        if (gross <= 7999) return 300;
        if (gross <= 11999) return 400;
        if (gross <= 14999) return 500;
        if (gross <= 19999) return 600;
        if (gross <= 24999) return 750;
        if (gross <= 29999) return 850;
        if (gross <= 34999) return 900;
        if (gross <= 39999) return 950;
        if (gross <= 44999) return 1000;
        if (gross <= 49999) return 1100;
        if (gross <= 59999) return 1200;
        if (gross <= 69999) return 1300;
        if (gross <= 79999) return 1400;
        if (gross <= 89999) return 1500;
        if (gross <= 99999) return 1600;
        return 1700;
    }

    const nhifDeduction = calculateNHIF(grossSalary);

  
    function calculatePAYE(gross) {
        let tax = 0;

        if (gross <= 24000) {
            tax = gross * 0.1;
        } else if (gross <= 32333) {
            tax = (24000 * 0.1) + ((gross - 24000) * 0.25);
        } else {
            tax = (24000 * 0.1) + (8333 * 0.25) + ((gross - 32333) * 0.3);
        }

        return tax;
    }

    const payee = calculatePAYE(grossSalary);
    const netSalary = grossSalary - payee - nhifDeduction - nssfDeduction;

    console.log("Gross Salary: KES", grossSalary.toFixed(2));
    console.log("PAYE (Tax): KES", payee.toFixed(2));
    console.log("NHIF Deduction: KES", nhifDeduction.toFixed(2));
    console.log("NSSF Deduction: KES", nssfDeduction.toFixed(2));
    console.log("Net Salary: KES", netSalary.toFixed(2));
}

salaryCalculator();
