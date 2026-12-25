const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch({
    headless: false,
  });
  const context = await browser.newContext({
    recordVideo: { dir: "videos/" },
  });
  const page = await context.newPage();
  try {
  await page.goto("https://authorized-partner.vercel.app/");
  await page
    .getByRole("link", { name: "Get Started" })
    .getByRole("button")
    .click();
  await page.getByRole("checkbox", { name: "I agree to the Terms of" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("textbox", { name: "First Name" }).click();
  await page
    .getByRole("textbox", { name: "First Name" })
    .fill("Test_firstName");
  await page.getByRole("textbox", { name: "First Name" }).press("Tab");
  await page.getByRole("textbox", { name: "Last Name" }).fill("Test_lastName");
  await page.getByRole("textbox", { name: "Last Name" }).press("Tab");
  await page.getByRole("textbox", { name: "Email Address" }).click();
  await page
    .getByRole("textbox", { name: "Email Address" })
    .press("ControlOrMeta+End");
  await page.getByRole("textbox", { name: "Email Address" }).click();
  await page.getByRole("textbox", { name: "Email Address" }).click();
  await page
    .getByRole("textbox", { name: "Email Address" })
    .fill("authorizedpartner");
  await page.getByRole("textbox", { name: "Email Address" }).click();
  await page
    .getByRole("textbox", { name: "Email Address" })
    .fill("authorizedpartner.qa@gmail.com");
  await page.getByRole("textbox", { name: "Phone Number" }).click();
  await page.getByRole("textbox", { name: "Phone Number" }).fill("9815295099");
  await page.getByRole("textbox", { name: "Phone Number" }).press("ArrowLeft");
  await page.getByRole("textbox", { name: "Phone Number" }).press("ArrowLeft");
  await page.getByRole("textbox", { name: "Phone Number" }).press("ArrowLeft");
  await page.getByRole("textbox", { name: "Phone Number" }).fill("9815294099");
  await page.getByRole("textbox", { name: "Phone Number" }).press("ArrowLeft");
  await page.getByRole("textbox", { name: "Phone Number" }).press("ArrowLeft");
  await page.getByRole("textbox", { name: "Phone Number" }).fill("9815394099");
  await page.getByRole("textbox", { name: "Phone Number" }).press("ArrowLeft");
  await page.getByRole("textbox", { name: "Phone Number" }).fill("9812394099");
  await page.getByRole("textbox", { name: "Phone Number" }).press("ArrowDown");
  await page.getByRole("textbox", { name: "Phone Number" }).press("ArrowRight");
  await page.getByRole("textbox", { name: "Phone Number" }).press("ArrowRight");
  await page.getByRole("textbox", { name: "Phone Number" }).fill("9812344099");
  await page.getByRole("textbox", { name: "Phone Number" }).press("ArrowRight");
  await page.getByRole("textbox", { name: "Phone Number" }).fill("9812345099");
  await page.getByRole("textbox", { name: "Phone Number" }).press("ArrowRight");
  await page.getByRole("textbox", { name: "Phone Number" }).fill("9812345699");
  await page.getByRole("textbox", { name: "Phone Number" }).press("ArrowRight");
  await page.getByRole("textbox", { name: "Phone Number" }).fill("9812345679");
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill("Test@123");
  await page.locator('input[name="password"]').press("Tab");
  await page
    .locator('[id="_r_6_-form-item"]')
    .getByRole("button", { name: "Show password" })
    .press("Tab");
  await page.locator('input[name="confirmPassword"]').fill("Test@123");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("textbox", { name: "Phone Number" }).click();
  await page.getByRole("textbox", { name: "Phone Number" }).fill("9812345673");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("textbox", { name: "Phone Number" }).click();
  await page.getByRole("textbox", { name: "Phone Number" }).fill("9812343244");
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("textbox").fill("");
  await page.getByRole("textbox").click();
  await page.getByRole("textbox").fill("169329");
  await page.getByRole("button", { name: "Verify Code" }).click();
  await page.getByRole("textbox").fill("169329");
  await page.getByRole("textbox", { name: "Name" }).click();
  await page.getByRole("textbox", { name: "Name" }).fill("Test_agency");
  await page.getByRole("textbox", { name: "Name" }).press("Tab");
  await page
    .getByRole("textbox", { name: "Role in Agency" })
    .fill("webdeveloper");
  await page.getByRole("textbox", { name: "Role in Agency" }).press("Tab");
  await page
    .getByRole("textbox", { name: "Email Address" })
    .fill("test@agency.com");
  await page.getByRole("textbox", { name: "Email Address" }).press("Tab");
  await page.getByRole("textbox", { name: "Website" }).fill("testagency.com");
  await page.getByRole("textbox", { name: "Website" }).press("Tab");
  await page
    .getByRole("textbox", { name: "Address", exact: true })
    .fill("kathmandu");
  await page
    .getByRole("textbox", { name: "Address", exact: true })
    .press("Tab");
  await page.getByRole("combobox").click();
  await page.getByRole("textbox", { name: "Search..." }).fill("ne");
  await page.locator("#radix-_r_84_").click();
  await page.getByRole("combobox").click();
  await page.getByRole("button", { name: "Next" }).click();
  await page.getByRole("option", { name: "1 year" }).click();
  await page
    .getByRole("spinbutton", { name: "Number of Students Recruited" })
    .click();
  await page
    .getByRole("spinbutton", { name: "Number of Students Recruited" })
    .fill("20");
  await page.getByRole("textbox", { name: "Focus Area" }).click();
  await page
    .getByRole("textbox", { name: "Focus Area" })
    .fill("UG admission to USA");
  await page.getByRole("textbox", { name: "Focus Area" }).press("Tab");
  await page.getByRole("spinbutton", { name: "Success Metrics" }).fill("60");
  await page.getByRole("checkbox", { name: "Career Counseling" }).click();
  await page.getByRole("checkbox", { name: "Admission Applications" }).click();
  await page.getByRole("checkbox", { name: "Career Counseling" }).click();
  await page.getByRole("checkbox", { name: "Visa Processing" }).click();
  await page.getByRole("button", { name: "Next" }).click();
  await page
    .getByRole("textbox", { name: "Business Registration Number" })
    .click();
  await page
    .getByRole("textbox", { name: "Business Registration Number" })
    .fill("1234567897");
  await page
    .getByRole("textbox", { name: "Business Registration Number" })
    .press("Tab");
  await page.getByRole("combobox", { name: "Preferred Countries" }).click();
  await page.getByRole("textbox", { name: "Search..." }).fill("ne");
  await page.locator("#radix-_r_9f_").click();
  await page.getByRole("checkbox", { name: "Universities" }).click();
  await page.getByRole("checkbox", { name: "Colleges" }).click();
  await page.locator(".flex.flex-col.items-center").first().click();
  await page
    .getByRole("button", { name: "Choose File" })
    .first()
    .setInputFiles("revision .png");
  await page.getByRole("button", { name: "Submit" }).click();
  await page.goto("https://authorized-partner.vercel.app/admin/profile");

  // ---------------------
  } finally {
    await context.close();
    await browser.close();
  }
})();
