exports.generatePayroll = async (req, res) => {
    console.log("Payroll API HIT ✅");

    res.json({
        message: "Payroll generator working"
    });
};