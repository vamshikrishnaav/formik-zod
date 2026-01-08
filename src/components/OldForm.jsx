
import React from "react";
import {z} from "zod"
import { toFormikValidationSchema } from "zod-formik-adapter";
import "./Form.css";
import { useFormik } from "formik";


const userSchema = z.object({
  name: z.string().min(1, "required"),
  email: z.string().email("invalid email format"),
  channel: z.string().min(1, "required"),
});

const initialValues = {
  name: "vamshi",
  email: "",
  channel: "",
};

const onSubmit = (values) => {
  console.log("Form data",values);
};


const OldForm = () => {
  const formik = useFormik({
    initialValues,
    onSubmit,
       validationSchema: toFormikValidationSchema(userSchema),
  });

  console.log('visited fields',formik.errors);

  return (
    <div>
      <form onSubmit={formik.handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          {...formik.getFieldProps('name')}
          className={formik.touched.name &&formik.errors.name ? "error" : ""}
        />
        {formik.touched.name && formik.errors.name ? <div>{formik.errors.name}</div>:null}
        <label htmlFor="email">E-mail</label>
        <input
          type="text"
          name="email"
          placeholder="email"
            {...formik.getFieldProps('email')}
           className={formik.touched.email &&formik.errors.email ? "error" : ""}
            
        />
         {formik.touched.email && formik.errors.email ? <div>{formik.errors.email}</div>:null}
        <label htmlFor="channel">Channel</label>
        <input
          type="text"
          name="channel"
          placeholder="channel"
            {...formik.getFieldProps('channel')}
          className={ formik.touched.channel && formik.errors.channel ? "error" : ""}
        />
         {formik.touched.channel &&formik.errors.channel ? <div>{formik.errors.channel}</div>:null}
        <button type="submit"> submit</button>
      </form>
    </div>
  );
};

export default OldForm;
